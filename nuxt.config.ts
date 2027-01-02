import { fileURLToPath } from "node:url";
import { componentMeta } from "./app/types/steam/component-meta.generated";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  $meta: { name: "steam-web-api" },

  runtimeConfig: {
    steamId: "",
    steamApiKey: "",
  },

  hooks: {
    "components:extend"(components) {
      for (const component of components) {
        const meta = componentMeta[component.pascalName as keyof typeof componentMeta];
        if (meta) {
          component.meta = { ...component.meta, description: meta.description };
          component.declarationPath = fileURLToPath(new URL(meta.declarationPath, import.meta.url));
        }
      }
    },
  },
});
