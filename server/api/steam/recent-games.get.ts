export default defineEventHandler(async (event) => {
  const { key, steamid } = getSteamCredentials(event);
  const url = new URL("https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/");
  url.searchParams.set("key", key);
  url.searchParams.set("steamid", steamid);
  url.searchParams.set("format", "json");

  const response = await fetch(url, { method: "GET" });
  if (!response.ok) {
    throw createError({
      status: 503,
      statusText: `Steam API response ${response.status} ${response.statusText}`,
    });
  }
  return (await response.json()) as SteamApiRecentGamesResponse;
});
