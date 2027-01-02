<script setup lang="ts">
import "temporal-polyfill/global";
import type { FunctionalComponent } from "vue";
import type { SteamOwnedGameCardProps } from "../../types/steam/owned-game-card";

const {
  language = "english",
  dlc: _dlc = [],
  mode = "scroll",
  showAppid = false,
  showDlc = false,
  showScreenshot = false,
  game,
} = defineProps<SteamOwnedGameCardProps>();
const appid = computed(() => {
  if (game) {
    if (typeof game === "string" || typeof game === "number") {
      return game.toString();
    }
    return game.appid;
  }
  return undefined;
});

const { data, pending } = useFetch("/api/steam/app-details", {
  method: "GET",
  query: { appids: appid, filters: ["basic", "screenshots"], l: language },
});
const app = computed(() => {
  if (data.value && appid.value) {
    return data.value[appid.value]!.data;
  }
});

const dlc = computed(() => {
  if (!app.value) return [];
  if (_dlc.length === 0) return app.value.dlc;
  const result: number[] = [];
  _dlc.forEach((item) => {
    if (app.value!.dlc?.includes(item)) result.push(item);
  });
  return result;
});

const currentIndex = ref(0);

const TurnPageButton: FunctionalComponent<{ text: string }> = (props, { attrs }) =>
  h(
    "button",
    {
      ...attrs,
      class: [
        attrs.class,
        "transform translate-y-[-50%] w-4 h-10 z-10 rounded-md transition",
        "bg-neutral-950/30 dark:bg-neutral-50/30 text-neutral-50 dark:text-neutral-950",
        "hover:bg-neutral-950 hover:dark:bg-neutral-50",
      ],
      type: "button",
    },
    props.text,
  );

const playtime = computed(() => {
  if (!game || typeof game !== "object") return undefined;
  return Temporal.Duration.from({ minutes: game.playtime_forever }).round({
    largestUnit: "hour",
    smallestUnit: "hour",
  });
});
const lastplay = computed(() => {
  if (!game || typeof game !== "object") return undefined;
  return Temporal.Instant.fromEpochMilliseconds(game.rtime_last_played * 1000).toZonedDateTimeISO(
    "Asia/Shanghai",
  );
});
</script>

<template>
  <div
    class="border border-muted ring ring-default shadow-lg rounded-lg bg-muted flex flex-col overflow-hidden pb-2 @container"
    v-if="app"
  >
    <div class="rounded-t-lg w-full h-fit" aria-label="Cover of the game">
      <div
        v-if="showScreenshot && app.screenshots && app.screenshots.length > 0"
        aria-label="scrollable screenshots"
        class="relative rounded-t-lg w-full h-fit overflow-x-hidden"
      >
        <ul
          class="flex flex-row h-fit w-full transition duration-500"
          :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
        >
          <li style="flex: 0 0 100%" v-for="item of app.screenshots" :key="item.id">
            <img
              class="w-full h-fit"
              :src="item.path_full"
              :alt="`Screenshot of game ${app.name!}`"
            />
          </li>
        </ul>
        <turn-page-button
          class="absolute left-1 top-[50%]"
          text="&LeftAngleBracket;"
          aria-label="Turn to previous screenshot"
          @click="
            () => {
              if (currentIndex > 0) currentIndex -= 1;
              else currentIndex = app!.screenshots!.length - 1;
            }
          "
        />
        <turn-page-button
          class="absolute right-1 top-[50%]"
          text="&RightAngleBracket;"
          aria-label="Turn to next screenshot"
          @click="
            () => {
              if (currentIndex < app!.screenshots!.length - 1) currentIndex += 1;
              else currentIndex = 0;
            }
          "
        />
      </div>

      <img v-else class="rounded-t-lg w-full h-fit" :alt="app.name!" :src="app.header_image!" />
    </div>

    <p class="px-4 py-1 mt-3 text-xl font-bold">{{ app.name! }}</p>
    <p v-if="showAppid" class="px-4 py-1 text-sm">Appid {{ app.steam_appid! }}</p>

    <div
      v-if="showDlc && mode === 'scroll' && dlc && dlc.length > 0"
      class="flex flex-row w-full gap-x-2 h-24 pb-2 px-4 mt-2 overflow-x-auto"
      aria-label="DLCs"
    >
      <div v-for="item of dlc" :key="item" class="border border-muted rounded-lg h-22 min-w-fit">
        <img
          class="h-full w-fit rounded-lg"
          :src="`/api/steam/app-details-redirect?from=${item}&to=capsule_image&l=${language}`"
          :alt="`Image of dlc appid ${item}`"
        />
      </div>
    </div>

    <p class="px-4 py-1 text-sm line-clamp-4">{{ app.short_description! }}</p>

    <div
      v-if="showDlc && mode === 'grid' && dlc && dlc.length > 0"
      class="px-4 pt-2 grid grid-cols-1 @sm:grid-cols-2 @lg:grid-cols-3 gap-3"
    >
      <div v-for="item of dlc" :key="item" class="border border-muted rounded-lg h-full min-w-fit">
        <img
          class="w-full rounded-lg"
          :src="`/api/steam/app-details-redirect?from=${item}&to=capsule_image&l=${language}`"
          :alt="`Image of dlc appid ${item}`"
        />
      </div>
    </div>

    <div v-if="game" class="px-4 flex flex-row items-center gap-x-2">
      <time
        v-if="playtime"
        class="rounded-full ring ring-accented px-2 bg-accented text-sm font-mono"
        :datetime="playtime.toString()"
      >
        {{ playtime.toLocaleString() }}
      </time>
      <time
        v-if="lastplay"
        class="rounded-full ring ring-accented px-2 bg-accented text-sm font-mono"
        :datetime="lastplay.toString()"
      >
        {{ lastplay.toPlainDate() }}
      </time>
    </div>
  </div>
</template>

<style scoped></style>
