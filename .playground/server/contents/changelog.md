# 版本日志

## 0.1.1

- 为组件添加完整的文档和参数注释。
  - 一个自动运行的脚本负责将类型文件中的注释同步到 Nuxt 的类型系统与 `web-types.json` 中，从而允许 VS Code 和 JetBrains WebStorm 都能正常显示文档。

## 0.1.0

- 添加组件：`steam-owned-game-card` 和 `steam-owned-game-library`。
- 添加端点：`GET /api/steam/games`、`GET /api/steam/recent-games` 和 `GET /api/steam/app-details`。
