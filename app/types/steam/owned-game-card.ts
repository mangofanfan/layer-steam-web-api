import type { DefineComponent } from "vue";
import type { SteamLanguage } from "../../../shared/schemas/steam-api/language";

export interface SteamOwnedGameCardProps {
  /**
   * Steam appid of the game, or a SteamGameData object containing the appid and playtime stats.
   */
  game?: SteamGameData | number | string;
  /**
   * Language of the game details returned by the Steam API.
   *
   * @default "english"
   */
  language?: SteamLanguage;
  /**
   * Appids of the DLCs to display, in order. When empty, all DLCs of the game are displayed.
   */
  dlc?: number[];
  /**
   * Layout of the DLC list: `scroll` renders a horizontal scroller, `grid` renders a grid.
   *
   * @default "scroll"
   */
  mode?: "scroll" | "grid";
  /**
   * Show the game's appid below its name. Mostly for debug.
   *
   * @default false
   */
  showAppid?: boolean;
  /**
   * Show the DLC list of the game.
   *
   * @default false
   */
  showDlc?: boolean;
  /**
   * Show a screenshot carousel instead of the header image.
   *
   * @default false
   */
  showScreenshot?: boolean;
}

/**
 * Display a card for a game owned by the user, including game details and the user's playtime stats.
 *
 * Details are fetched from `GET /api/steam/app-details`.
 */
declare const SteamOwnedGameCard: DefineComponent<SteamOwnedGameCardProps>;

export default SteamOwnedGameCard;
