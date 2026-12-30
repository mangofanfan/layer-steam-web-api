interface SteamStoreApiAppDetailData_Requirements {
  minimum: string;
  recommended: string;
}

interface SteamStoreApiAppDetailData_Package {
  name: string;
  title: string;
  description: string;
  selection_text: string;
  save_text: string;
  display_type: number;
  is_recurring_subscription: string; // "false" ？
  subs: {
    packageid: number;
    percent_saving_text: string;
    percent_saving: number;
    option_text: string;
    option_description: string;
    can_get_free_license: string; // "0" ？
    is_free_license: boolean;
    price_in_cents_with_discount: number;
  }[];
}

interface SteamStoreApiAppDetailData {
  type?: string;
  name?: string;
  steam_appid?: string;
  required_age?: number;
  is_free?: boolean;
  controller_support?: string;
  dlc?: number[];
  detailed_description?: string;
  about_the_game?: string;
  short_description?: string;
  supported_languages?: string;
  header_image?: string;
  capsule_image?: string;
  capsule_imagev5?: string;
  website?: string | null;
  pc_requirements?: SteamStoreApiAppDetailData_Requirements;
  mac_requirements?: SteamStoreApiAppDetailData_Requirements;
  linux_requirements?: SteamStoreApiAppDetailData_Requirements;
  legal_notice?: string;

  developers?: string[];

  publishers?: string[];

  price_overview?: {
    currency: string;
    initial: number;
    final: number;
    discount_percent: number;
    initial_formatted: string;
    final_formatted: string;
  };

  packages?: number[];

  package_groups?: SteamStoreApiAppDetailData_Package[];

  platforms?: Record<"windows" | "mac" | "linux", boolean>;

  metacritic?: {
    score: number;
    url: string;
  };

  categories?: {
    id: number;
    description: string;
  }[];

  genres?: {
    id: string; // "<number>" ？
    description: string;
  };

  screenshots?: {
    id: number;
    path_thumbnail: string;
    path_full: string;
  }[];

  moives?: {
    id: number;
    name: string;
    thumbnail: string;
    dash_av1: string;
    dash_h264: string;
    hls_h264: string;
    highlight: boolean;
  }[];

  recommendations?: {
    total: number;
  };

  achievements?: {
    total: number;
    highlighted: {
      icon: string;
      localized_name: string;
      archived: number;
      hidden: number;
      name: string;
      path: string;
    }[];
  };

  release_date?: {
    coming_soon: boolean;
    date: string;
  };

  support_info?: {
    url: string;
    email: string;
  };

  background?: string;

  background_raw?: string;

  content_descriptions?: {
    ids: number[];
    notes: string;
  };

  ratings?: Record<string, object>;
}
