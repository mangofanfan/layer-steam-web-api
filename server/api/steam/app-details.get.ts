import * as z from "zod";
import { SteamLanguageSchema } from "#layers/steam-web-api/shared/schemas/steam-api/language.ts";

const toArray = (val: unknown) => {
  if (val === undefined || val === null || val === "") return undefined;
  return Array.isArray(val) ? val : [val];
};

const querySchema = z.object({
  appids: z.preprocess(toArray, z.array(z.string()).min(1)),
  filters: z.preprocess(
    toArray,
    z
      .array(
        z.enum([
          "basic",
          "developers",
          "publishers",
          "price_overview",
          "packages",
          "package_groups",
          "platforms",
          "metacritic",
          "categories",
          "genres",
          "screenshots",
          "movies",
          "recommendations",
          "achievements",
          "release_date",
          "support_info",
          "background",
          "background_raw",
          "content_descriptors",
          "ratings",
        ]),
      )
      .default([]),
  ),
  l: SteamLanguageSchema,
});

export default defineCachedEventHandler(
  async (event) => {
    const { appids, filters, l } = await getValidatedQuery(event, querySchema.parse);

    // Steam 的此 API 端点不支持重复键名的查询参数作为数组，遂使用 , 拼接
    // （/api/steam/... 不受 Steam 影响，该怎么传还是怎么传）
    const url = new URL("https://store.steampowered.com/api/appdetails");
    url.searchParams.append("appids", appids.join(","));
    if (filters.length > 0) {
      url.searchParams.append("filters", filters.join(","));
    }
    url.searchParams.set("l", l);

    const response = await fetch(url);

    if (!response.ok) {
      throw createError({
        status: 503,
        statusText: `Steam store api response ${response.status} ${response.statusText}`,
      });
    }

    return (await response.json()) as Record<
      string,
      { success: boolean; data: SteamStoreApiAppDetailData }
    >;
  },
  { maxAge: 3600 },
);
