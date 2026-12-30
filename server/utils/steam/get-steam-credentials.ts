import { H3Event } from "h3";

export const getSteamCredentials = (event: H3Event) => {
  const config = useRuntimeConfig(event);
  const steamid = config.steamId as string;
  const key = config.steamApiKey as string;
  if (!key || !steamid) {
    throw createError({
      status: 503,
      statusText: "Please set steam api key before using layer-steam-web-api endpoints.",
    });
  }
  return { key, steamid };
};
