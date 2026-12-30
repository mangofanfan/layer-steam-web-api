export default defineNuxtConfig({
  devtools: { enabled: true },
  extends: [".."],
  modules: ["@nuxt/ui", "@comark/vue"],
  css: ["assets/css/main.css"],
  devServer: { port: 5002 },
});
