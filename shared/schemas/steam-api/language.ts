import {enum as z_enum, type infer as z_infer} from 'zod'

const steamLanguageValues = ['english', 'schinese', 'tchinese'] as const;

export const SteamLanguageSchema = z_enum(steamLanguageValues).default('english');

export type SteamLanguage = z_infer<typeof SteamLanguageSchema>;
