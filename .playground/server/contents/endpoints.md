# Nuxt server api 端点

## GET `/api/steam/app-details`

实际请求的是 `https://store.steampowered.com/api/appdetails` 。若 Steam store API 响应错误，本端点返回 503 并在消息中附带原始响应。

| 参数    | 类型               | 描述                                                                                                  |
| ------- | ------------------ | ----------------------------------------------------------------------------------------------------- |
| appids  | string \| string[] | Steam appid，提供一个时可以查询该游戏的详细信息；提供多个时，参数 `filters` 只能为 `price_overview`。 |
| filters | 枚举字符串值的列表 | 过滤返回结果。`basic` 包含游戏的基本信息。                                                            |
| l       | enum               | 语言，需要为 `schinese` `tchinese` `english` 等 Steam 允许的值……                                      |

以下是源码中的校验结构。

::code-collapse

```ts
import * as z from "zod";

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
```

::

示例响应：

::code-collapse

```json
{
  "4348910": {
    "success": true,
    "data": {
      "type": "game",
      "name": "Probably Stolen - Cyberpunk Shopkeeper Sim",
      "steam_appid": 4348910,
      "required_age": 0,
      "is_free": false,
      "dlc": [5113870],
      "detailed_description": "<p class=\"bb_paragraph\" >In a towering space station split by wealth and corruption, ...",
      "about_the_game": "<p class=\"bb_paragraph\" >In a towering space station split by wealth and corruption, ...",
      "short_description": "Probably Stolen is a cyberpunk shopkeeping simulator set in a dystopian space station. ...",
      "supported_languages": "English, German, Japanese, Russian, Simplified Chinese, French, Spanish - Spain, Polish",
      "header_image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4348910/8e4007011f88fe325fc27b05f676420682c8c6fd/header_alt_assets_3.jpg?t=1796994197",
      "capsule_image": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4348910/be61ce037f66c9a5dc4a8c3ed940cff8af40cfbd/capsule_231x87_alt_assets_3.jpg?t=1796994197",
      "capsule_imagev5": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4348910/be61ce037f66c9a5dc4a8c3ed940cff8af40cfbd/capsule_184x69_alt_assets_3.jpg?t=1796994197",
      "website": null,
      "pc_requirements": {
        "minimum": "<strong>Minimum:</strong><br><ul class=\"bb_ul\"><li>Requires a 64-bit processor and operating system<br></li><li><strong>OS:</strong> Win 10, x64<br></li><li><strong>Processor:</strong> Intel Core i3 or equivalent<br></li><li><strong>Memory:</strong> 8 GB RAM<br></li><li><strong>Graphics:</strong> GTX 650ti equivalent or higher<br></li><li><strong>DirectX:</strong> Version 10<br></li><li><strong>Storage:</strong> 1 GB available space</li></ul>",
        "recommended": "<strong>Recommended:</strong><br><ul class=\"bb_ul\"><li>Requires a 64-bit processor and operating system</li></ul>"
      },
      "mac_requirements": {
        "minimum": "<strong>Minimum:</strong><br><ul class=\"bb_ul\"></ul>",
        "recommended": "<strong>Recommended:</strong><br><ul class=\"bb_ul\"></ul>"
      },
      "linux_requirements": {
        "minimum": "<strong>Minimum:</strong><br><ul class=\"bb_ul\"></ul>",
        "recommended": "<strong>Recommended:</strong><br><ul class=\"bb_ul\"></ul>"
      },
      "legal_notice": "Developed by Questing Goose Studio and Published by tinyBuild Ⓒ 2026. All rights reserved.",
      "screenshots": [
        {
          "id": 0,
          "path_thumbnail": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4348910/c3fd208d9830641a432822c2ffb762824980ce7b/ss_c3fd208d9830641a432822c2ffb762824980ce7b.600x338.jpg?t=1796994197",
          "path_full": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4348910/c3fd208d9830641a432822c2ffb762824980ce7b/ss_c3fd208d9830641a432822c2ffb762824980ce7b.1920x1080.jpg?t=1796994197"
        }
      ]
    }
  }
}
```

::

## GET `/api/steam/games`

实际请求的是 `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/` 。若 Steam web API 响应错误，本端点返回 503 并在消息中附带原始响应。

配置完毕 Steam 账户的 ID 和 Key 之后，运行时无需任何查询参数。

示例响应：

::code-collapse

```json
{
  "response": {
    "game_count": 1,
    "games": [
      {
        "appid": 730,
        "playtime_forever": 18407,
        "playtime_windows_forever": 18271,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "playtime_deck_forever": 0,
        "rtime_last_played": 1726803186,
        "playtime_disconnected": 8
      }
    ]
  }
}
```

::

## GET `/api/steam/recent-games`

实际请求的是 `https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/` 。若 Steam web API 响应错误，本端点返回 503 并在消息中附带原始响应。

配置完毕 Steam 账户的 ID 和 Key 之后，运行时无需任何查询参数。

示例响应：

::code-collapse

```json
{
  "response": {
    "total_count": 1,
    "games": [
      {
        "appid": 1937500,
        "name": "Let's School",
        "playtime_2weeks": 1132,
        "playtime_forever": 1132,
        "img_icon_url": "ee8e8ba70a3f8b7f2eae27d052d872b6b87c602f",
        "playtime_windows_forever": 1132,
        "playtime_mac_forever": 0,
        "playtime_linux_forever": 0,
        "playtime_deck_forever": 0
      }
    ]
  }
}
```

::

## 其他端点

### GET `/api/steam/app-details-redirect`

重定向端点，重定向至指定的 Steam 游戏的 basic 资料中的 image URL。

不建议使用，你可以自行从 [GET `/api/steam/app-details`](#get-apisteamapp-details) 中提取这些 URL 并显示。
