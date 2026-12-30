export default defineAppConfig({
  steamWebApi: {
    cacheMaxAge: 24 * 60 * 60,
  },
});

declare module "@nuxt/schema" {
  interface AppConfigInput {
    steamWebApi: {
      // Cache endpoint max age
      cacheMaxAge: number;
    };
  }
}
