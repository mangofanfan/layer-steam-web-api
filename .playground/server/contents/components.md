<!--suppress HtmlUnknownTag, CheckEmptyScriptTag -->

# 组件

::alert{color="warning"}
这些组件中内建了一些基于用户的浏览器实现的本地化功能（[Temporal API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)），因此在 SSR 时可能出现水合错误。<br>
你应该考虑使用它们的 lazy 版本、使用 `<client-only>` 组件包裹或包含在 `.client.vue` 组件中。
::

::alert{color="warning" class="mt-4"}
组件显示的图像直接来自 Steam 的 CDN 域名，图像加载速度不受本 Layer 控制。
::

## steam-owned-game-card

此组件自身不附带任何尺寸相关的样式。

将游戏的 Steam appid 作为 `game` 传入，此卡片随后将 [`GET /api/steam/app-details`](/endpoints#get-apisteamapp-details) 以获取此游戏的详细信息。

```vue
<template>
  <steam-owned-game-card game="4348910" />
</template>
```

<steam-owned-game-card game="4348910" />

？！大大！？所以我们接下来会用 `max-w-120` 来限制此组件的大小。你也应该通过你的方案限制组件尺寸，或者使用 [`steam-owned-game-library`](#steam-owned-game-library) 组件。

`game` 也可以是一个 `GameData` 类型的对象，以在卡片上同时显示你的游戏时长与上次游玩时间。

```vue
<script>
const game = {
  appid: 2194530,
  playtime_forever: 1103,
  rtime_play_time: 1736250483,
};
// 如此设计参数名是为了方便直接使用从 Steam API 的返回字段。你可以直接将返回字段传入，多余的字段会自动忽略。
</script>

<template>
  <steam-owned-game-card class="max-w-120" :game />
</template>
```

<steam-owned-game-card class="max-w-120" :game='{"appid":2194530,"playtime_forever":1103,"rtime_last_played":1736250483}' />

时间使用 [Temporal API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal) 处理和显示，使用
[temporal-polyfill](https://www.npmjs.com/package/temporal-polyfill) 作为 polyfill。这也是本组件可能出现水合错误的原因。避免传入
`GameData` 类型的对象（而是直接传入 appid）是避免出现水合错误的另一解法。

如果你希望在卡片中显示游戏的 ID，可以设置 `showAppid` 为 `true`。此选项默认为 false，并作为调试选项提供。

```vue
<template>
  <steam-owned-game-card class="max-w-120" game="4348910" show-appid />
</template>
```

<steam-owned-game-card class="max-w-120" game="4348910" :show-appid="true" />

`language` 可选参数用于指定语言。Steam 要求语言为全小写的字符串，如 `schinese` `tchinese` `english` 等。

默认语言为英语。游戏名称、介绍文本与图像都可以本地化，但实际效果取决于游戏自身的国际化程度。不支持的语言、未翻译至所选语言的内容仍会以英语返回。

```vue
<template>
  <steam-owned-game-card class="max-w-120" game="4348910" language="schinese" />
</template>
```

<steam-owned-game-card class="max-w-120" game="4348910" language="schinese" />

`showDlc` 可选参数用于控制是否显示 DLC。DLC 会以横向卡片列表的形式显示，默认为 false。

这会显示出此游戏的全部 DLC，而不只是你所拥有的 DLC。

```vue
<template>
  <steam-owned-game-card class="max-w-120" game="949230" language="schinese" :show-dlc="true" />
</template>
```

<steam-owned-game-card class="max-w-120" game="949230" language="schinese" :show-dlc="true" />

怎么这样啊，不能只展示你拥有的 DLC 吗？你可以手动维护一个 `number[]` 类型的数组传递给 `dlc` 参数，以控制组件只显示你指定的 DLC。这也可以控制 DLC 的展示顺序。

<alert description="Steam 并未提供列出用户所拥有的所有 DLC 的接口，因此手动维护一个 DLC 列表就是最简单最便捷最不绕弯子的做法。" />

```vue
<script>
const dlc = [2427743, 4544310];
</script>

<template>
  <steam-owned-game-card
    class="max-w-120"
    game="949230"
    language="schinese"
    :show-dlc="true"
    :dlc
  />
</template>
```

<steam-owned-game-card class="max-w-120" game="949230" language="schinese" :show-dlc="true" :dlc="[2427743, 4544310]" />

组件提供了两种显示模式，可以通过 `mode` 切换，默认为 `scroll`（DLC 横向滚动）。另一个模式 `grid` 的显示效果如下。

```vue
<script>
const dlc = [2427743, 4544310, 3725980, 3579770];
</script>

<template>
  <steam-owned-game-card
    class="max-w-120"
    game="949230"
    language="schinese"
    :show-dlc="true"
    :dlc
    mode="grid"
  />
</template>
```

<steam-owned-game-card class="max-w-120" game="949230" language="schinese" :show-dlc="true" mode="grid" :dlc="[2427743, 4544310, 3725980, 3579770]" />

在组建的显示尺寸较大时，你可能希望在卡片封面上轮播显示游戏截图。`showScreenshot` 可以实现你的需求。默认为 false，需要手动开启。

```vue
<script>
const dlc = [2427743, 4544310, 3725980, 3579770];
</script>

<template>
  <steam-owned-game-card
    game="949230"
    language="schinese"
    :show-dlc="true"
    :dlc
    :show-screenshot="true"
  />
</template>
```

<steam-owned-game-card game="949230" language="schinese" :show-dlc="true" :dlc="[2427743, 4544310, 3725980, 3579770]" :show-screenshot="true" />

以上是组件 `steam-owned-game-card` 的所有用法。

| Prop           | Type                                    | Description                                          |
| :------------- | :-------------------------------------- | :--------------------------------------------------- |
| game           | object \| string \| number \| undefined | 游戏信息。可以是 Steam appid，或一个 GameData 对象。 |
| language       | enum \| undefined                       | 语言，Steam 对语言的要求见上                         |
| showAppid      | boolean \| undefined                    | 控制是否显示 Appid                                   |
| showDlc        | boolean \| undefined                    | 控制是否显示 DLC 列表                                |
| dlc            | number\[\] \| undefined                 | 控制显示的 DLC 与显示顺序                            |
| mode           | 'scroll' \| 'grid' \| undefined         | 控制卡片显示样式                                     |
| showScreenshot | boolean \| undefined                    | 控制是否用轮播截图代替卡片封面                       |

## steam-owned-game-library

此组件是对多个 [`steam-owned-game-card`](#steam-owned-game-card) 组件的包装，它会以游戏库的形态显示多款游戏。

先展示十款游戏看看水平？

```vue
<script>
const features = [949230, 227300];
const games = [
  949230, 227300, 1991040, 2704110, 977950, 244850, 2194530, 1937500, 2593370, 2527500,
];
</script>

<template>
  <steam-owned-game-library :features :games />
</template>
```

<steam-owned-game-library :features="[949230,227300]" :games="[949230,227300,1991040,2704110,977950,244850,2194530,1937500,2593370,2527500]" />

这是一个非常简单的包装，你可以根据你的需要另外实现一个。

::alert{color="warning"}
本组件中，上部区域和下部区域均使用 grid 布局。在卡片的高度存在区别时，grid 布局会导致不如预期的显示错位。<br>
但是，考虑到引入瀑布流布局的外部依赖会在本 Layer 内造成不必要的耦合和复杂度，目前不考虑改进此问题。
::

你可以传入 `language` 和 `showAppid` 参数，效果与 [`steam-owned-game-card`](#steam-owned-game-card) 中一致。

```vue
<script>
const features = [949230, 227300];
const games = [
  227300, 949230, 1991040, 2704110, 977950, 244850, 2194530, 1937500, 2593370, 2527500,
];
</script>

<template>
  <steam-owned-game-library :features :games language="schinese" show-appid />
</template>
```

<steam-owned-game-library :features="[949230,227300]" :games="[227300,949230,1991040,2704110,977950,244850,2194530,1937500,2593370,2527500]" language="schinese" :show-appid="true" />

你可以 [`GET /api/steam/games`](/endpoints#get-apisteamgames) 来获取你的所有库存，将响应的有效部分作为 `games` 传入，这样做有一些好处：

- 无需手动查询和输入你的每一款库存游戏的 appid，组件会从 `games` 中获取。
- 自动显示每款游戏的游戏时长和最近游玩时间。
- `features` 从你传入的 `games` 中读取游戏时长和最近游玩时间，对应游戏不会再在下部区域重复显示。

::code-collapse

```vue
<script>
const features = [949230, 227300];

// const { data } = useFetch("/api/steam/games", { method: "GET" });
// games = computed(() => data.response.games)
// 响应中还包含很多其他字段，我们只需要以下三个。当然，多余的字段一起传入也并无不妥。
const games = [
  {
    appid: 227300,
    playtime_forever: 2924,
    rtime_last_played: 1796204051,
  },
  {
    appid: 244850,
    playtime_forever: 246,
    rtime_last_played: 1794544948,
  },
  {
    appid: 945360,
    playtime_forever: 93,
    rtime_last_played: 1734862314,
  },
  {
    appid: 949230,
    playtime_forever: 9924,
    rtime_last_played: 1796984510,
  },
  {
    appid: 977950,
    playtime_forever: 893,
    rtime_last_played: 1761832583,
  },
  {
    appid: 1937500,
    playtime_forever: 1132,
    rtime_last_played: 1796814748,
  },
  {
    appid: 1991040,
    playtime_forever: 728,
    rtime_last_played: 1759850914,
  },
  {
    appid: 2194530,
    playtime_forever: 1103,
    rtime_last_played: 1736250483,
  },
  {
    appid: 2593370,
    playtime_forever: 303,
    rtime_last_played: 1736252458,
  },
  {
    appid: 2704110,
    playtime_forever: 965,
    rtime_last_played: 1739790690,
  },
];
</script>

<template>
  <steam-owned-game-library :features :games language="schinese" />
</template>
```

::

<steam-owned-game-library :features="[949230, 227300]" language="schinese" :games='[{"appid": 227300,"playtime_forever": 2924,"rtime_last_played": 1796204051},{"appid": 244850,"playtime_forever": 246,"rtime_last_played": 1794544948},{"appid": 945360,"playtime_forever": 93,"rtime_last_played": 1734862314},{"appid": 949230,"playtime_forever": 9924,"rtime_last_played": 1796984510},{"appid": 977950,"playtime_forever": 893,"rtime_last_played": 1761832583},{"appid": 1937500,"playtime_forever": 1132,"rtime_last_played": 1796814748},{"appid": 1991040,"playtime_forever": 728,"rtime_last_played": 1759850914},{"appid": 2194530,"playtime_forever": 1103,"rtime_last_played": 1736250483},{"appid": 2593370,"playtime_forever": 303,"rtime_last_played": 1736252458},{"appid": 2704110,"playtime_forever": 965,"rtime_last_played": 1739790690}]' />

现在你已经学会了使用本 layer 提供的所有组件。
