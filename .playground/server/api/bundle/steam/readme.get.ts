import { parseMarkdown } from "comark";
import shiki from "@comark/plugin-shiki";
import * as path from "node:path";
import * as fs from "node:fs/promises";
import * as z from "zod";
import typescript from "@shikijs/langs/typescript";
import css from "@shikijs/langs/css";
import json from "@shikijs/langs/json";
import vue from "@shikijs/langs/vue";
import bash from "@shikijs/langs/bash";
import dotenv from "@shikijs/langs/dotenv";
import githubLight from "@shikijs/themes/github-light";
import githubDark from "@shikijs/themes/github-dark";

const querySchema = z.object({
  path: z.enum(["index.md", "endpoints.md", "components.md", "changelog.md"]),
});

export default defineEventHandler(async (event) => {
  const { path: filepath } = await getValidatedQuery(event, querySchema.parse);
  const readme = path.join(process.cwd(), ".playground/server/contents", filepath);
  const content = await fs.readFile(readme, "utf8");
  return await parseMarkdown(content, {
    plugins: [
      shiki({
        languages: [typescript, css, json, vue, bash, dotenv],
        themes: {
          light: githubLight,
          dark: githubDark,
        },
      }),
    ],
  });
});
