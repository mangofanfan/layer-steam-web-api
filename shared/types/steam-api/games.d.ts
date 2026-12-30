interface SteamApiGameItem {
  appid: number;
  playtime_forever: number;
  playtime_windows_forever: number;
  playtime_mac_forever: number;
  playtime_linux_forever: number;
  playtime_deck_forever: number;
  rtime_last_played: number;
  playtime_disconnected: number;
}

interface SteamApiGamesResponse {
  response: {
    game_count: number;
    games: SteamApiGameItem[];
  };
}

interface SteamApiRecentGameItem extends SteamApiGameItem {
  name: string;
  img_icon_url: string;
}

interface SteamApiRecentGamesResponse {
  response: {
    total_count: number;
    games: SteamApiRecentGameItem[];
  };
}
