// Generates web-types.json and app/types/steam/component-meta.generated.ts
// from the component type files in app/types/steam/*.ts.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const typesDir = path.join(rootDir, "app/types/steam");
const pkg = JSON.parse(readFileSync(path.join(rootDir, "package.json"), "utf8"));

const GENERATED_SUFFIX = ".generated.ts";

function toKebabCase(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

function stripQuotes(value) {
  const first = value[0];
  if ((first === '"' || first === "'" || first === "`") && value.at(-1) === first) {
    return value.slice(1, -1);
  }
  return value;
}

function getJSDocInfo(node) {
  const jsDocs = ts.getJSDocCommentsAndTags(node).filter((doc) => ts.isJSDoc(doc));
  const jsDoc = jsDocs.at(-1);
  if (!jsDoc) return {};

  const description = ts.getTextOfJSDocComment(jsDoc.comment)?.trim();
  let defaultValue;
  for (const tag of jsDoc.tags ?? []) {
    if (tag.tagName.text === "default") {
      defaultValue = ts.getTextOfJSDocComment(tag.comment)?.trim();
    }
  }
  return { description, defaultValue };
}

function parseComponentFile(filePath) {
  const fileName = path.basename(filePath);
  const sourceFile = ts.createSourceFile(
    fileName,
    readFileSync(filePath, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  const interfaces = new Map();
  for (const statement of sourceFile.statements) {
    if (ts.isInterfaceDeclaration(statement)) {
      interfaces.set(statement.name.text, statement);
    }
  }

  const components = [];
  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const isDeclare = statement.modifiers?.some(
      (modifier) => modifier.kind === ts.SyntaxKind.DeclareKeyword,
    );
    if (!isDeclare) continue;

    const declaration = statement.declarationList.declarations[0];
    const typeNode = declaration.type;
    if (
      !typeNode ||
      !ts.isTypeReferenceNode(typeNode) ||
      typeNode.typeArguments?.length !== 1
    ) {
      continue;
    }

    const symbolName = declaration.name.getText(sourceFile);
    const propsTypeName = typeNode.typeArguments[0].getText(sourceFile);
    const propsInterface = interfaces.get(propsTypeName);
    if (!propsInterface) {
      throw new Error(
        `[${fileName}] Interface "${propsTypeName}" used by ${symbolName} was not found in the same file.`,
      );
    }

    const doc = getJSDocInfo(statement);
    const fallbackDoc = getJSDocInfo(declaration);
    const description = doc.description || fallbackDoc.description || "";

    const props = [];
    for (const member of propsInterface.members) {
      if (!ts.isPropertySignature(member) || !member.name) continue;
      const rawName = member.name.getText(sourceFile).replace(/^['"]|['"]$/g, "");
      const propDoc = getJSDocInfo(member);
      const prop = {
        name: toKebabCase(rawName),
        description: propDoc.description ?? "",
        type: [member.type?.getText(sourceFile) ?? "any"],
      };
      if (propDoc.defaultValue !== undefined) {
        prop.default = stripQuotes(propDoc.defaultValue);
      }
      if (!member.questionToken) {
        prop.required = true;
      }
      props.push(prop);
    }

    components.push({
      symbolName,
      kebabName: toKebabCase(symbolName),
      description,
      props,
      declarationPath: `./${path.relative(rootDir, filePath).replace(/\\/g, "/")}`,
    });
  }
  return components;
}

const files = readdirSync(typesDir)
  .filter((file) => file.endsWith(".ts") && !file.endsWith(GENERATED_SUFFIX))
  .sort();

const components = files
  .flatMap((file) => parseComponentFile(path.join(typesDir, file)))
  .sort((a, b) => a.symbolName.localeCompare(b.symbolName));

if (components.length === 0) {
  throw new Error("No component declarations found in app/types/steam.");
}

const webTypes = {
  $schema: "http://json.schemastore.org/web-types",
  framework: "vue",
  name: pkg.name,
  version: pkg.version,
  "js-types-syntax": "typescript",
  "description-markup": "markdown",
  contributions: {
    html: {
      "vue-components": components.map((component) => ({
        name: component.kebabName,
        priority: "highest",
        source: { symbol: component.symbolName },
        description: component.description,
        props: component.props,
      })),
    },
  },
};

writeFileSync(
  path.join(rootDir, "web-types.json"),
  `${JSON.stringify(webTypes, null, 2)}\n`,
);

const metaEntries = components.map(
  (component) =>
    `  ${JSON.stringify(component.symbolName)}: {\n` +
    `    description: ${JSON.stringify(component.description)},\n` +
    `    declarationPath: ${JSON.stringify(component.declarationPath)},\n` +
    `  },`,
);

writeFileSync(
  path.join(typesDir, `component-meta${GENERATED_SUFFIX}`),
  `// Auto-generated by scripts/generate-component-meta.mjs. Do not edit.\n` +
    `export const componentMeta = {\n${metaEntries.join("\n")}\n} as const;\n`,
);

console.log(`Generated metadata for ${components.length} components.`);
