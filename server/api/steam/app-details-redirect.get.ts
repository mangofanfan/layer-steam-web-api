import { coerce as z_coerce, enum as z_enum, object as z_object } from "zod";
import { SteamLanguageSchema } from "#layers/steam-web-api/shared/schemas/steam-api/language.ts";

const querySchema = z_object({
  from: z_coerce.number(),
  to: z_enum(["header_image", "capsule_image", "capsule_imagev5"]),
  l: SteamLanguageSchema,
});

export default defineCachedEventHandler(
  async (event) => {
    const { from, to, l } = await getValidatedQuery(event, querySchema.parse);

    const url = new URL("https://store.steampowered.com/api/appdetails");
    url.searchParams.set("appids", from.toString());
    url.searchParams.set("filters", "basic");
    url.searchParams.set("l", l);

    const response = await fetch(url);

    if (!response.ok) {
      throw createError({
        status: 503,
        statusText: `Steam store api response ${response.status} ${response.statusText}`,
      });
    }

    const data = (await response.json()) as Record<
      string,
      { success: boolean; data: SteamStoreApiAppDetailData }
    >;
    const target = data[from.toString()]?.data[to];
    if (!target) {
      throw createError({
        status: 404,
        statusText: `Steam appid ${from} do not provide the ${to} url.`,
      });
    }
    return await sendRedirect(event, target);
  },
  { maxAge: 3600 },
);
