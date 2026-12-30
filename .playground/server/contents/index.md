# Simply display your steam library on your Nuxt site.

## 简介

此 Nuxt Layer 封装了在你的个人 Nuxt 网站上显示你的 Steam 游戏库所需的全部工具。它包括：

- 从环境变量读取你的 Steam API Key；
- 从你的 Nuxt server 携带 Key 请求 Steam Web API，获取你的库存与游戏时长；
- [一组位于你的 Nuxt 实例的 API 端点；](/endpoints)
- [封装完成的 `steam-owned-game-card` 和 `steam-owned-game-library` 组件。](/components)

## 设置

### 获取 ID 与 Key

以为你的个人 Nuxt 站点添加你的 Steam 游戏资料库为例，你需要获取你的 Steam 账户 ID 与 Web API Key。

Steam ID 是一串数字，你可以在 Steam 客户端与网页中的账户明细页左上角发现它。

![Steam ID](/images/steam-id.png)

而 API Key 需要在 <https://steamcommunity.com/dev/apikey> 申请。一个 Steam 账户只能拥有一个 API Key，并且需要绑定 Steam 手机验证器才能创建 Key。

总之，现在你就获得了自己的 ID 和 Key。

### 设置环境变量

本 layer 可以从环境变量直接读取 Steam Web API Key 以及需要展示的 Steam 账户 ID，这是基于 Nuxt 的运行时配置功能。

```dotenv
NUXT_STEAM_API_KEY=xxx
NUXT_STEAM_ID=xxx
```

在开发环境中，Nuxt 会自动读取目录下的 `.env` 文件。生产环境中，你需要根据具体情况选择配置方式：

- 如使用 Cloudflare Workers、Vercel 等托管服务，你可以在它们的对应设置面板中添加这些环境变量。
- Docker 等方式（真的吗？），在容器的启动命令或 docker-compose.yml 中配置环境变量。
- 自托管服务器部署时，请另寻对应的设置方案，或咨询可靠的 AI。

另外，你也可以通过 [`nuxt.config`](https://nuxt.com/docs/4.x/guide/going-further/runtime-config) 中的 `runtimeConfig` 来设置它们，与环境变量的方式完全等价。如果在你的使用场景下，源码是安全的，那么可以直接写在这里。

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  // other config

  runtimeConfig: {
    steamId: "xxx",
    steamApiKey: "xxx",
  },
});
```

设置完成后，使用 Nuxt DevTools 可以方便地检查运行时配置是否生效。

### 设置 Nuxt UI

在你的 Nuxt 项目中[整合 Nuxt UI（`@nuxt/ui`）和 TailwindCSS](https://ui.nuxt.com/docs/getting-started/installation/nuxt)
以应用组件所需的样式。

::code-group

```css [app/assets/css/main.css]
@import "tailwindcss";
@import "@nuxt/ui";

/* other styles */
```

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  // other config

  modules: ["@nuxt/ui"],
  css: ["assets/css/main.css"],
});
```

::

如果你不使用 Nuxt UI，那么至少需要单独整合 TailwindCSS。

::code-group

```css [app/assets/css/main.css]
@import "tailwindcss";

/* other styles */
```

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  // other config

  css: ["assets/css/main.css"],
});
```

::

### 使用组件或端点

在你的 Nuxt 前端中使用本 layer 提供的[组件](/components)或 [API 端点](/endpoints)。
