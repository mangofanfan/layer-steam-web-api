import type { DefineComponent } from "vue";
import type { SteamLanguage } from "../../../shared/schemas/steam-api/language";

export type SteamOwnedGameLibraryGame = SteamGameData | number;

export interface SteamOwnedGameLibraryProps {
  /**
   * Appids of the games displayed in the featured area at the top of the library.
   */
  features?: number[];
  /**
   * Language passed to every game card.
   *
   * @default "english"
   */
  language?: SteamLanguage;
  /**
   * Show each game's appid on its card. Mostly for debug.
   *
   * @default false
   */
  showAppid?: boolean;
  /**
   * Games to display, as Steam appids or SteamGameData objects.
   *
   * @default []
   */
  games?: SteamOwnedGameLibraryGame[];
}

/**
 * Display the user's Steam library in a grid layout. Each game is rendered with a SteamOwnedGameCard component.
 */
declare const SteamOwnedGameLibrary: DefineComponent<SteamOwnedGameLibraryProps>;

export default SteamOwnedGameLibrary;
