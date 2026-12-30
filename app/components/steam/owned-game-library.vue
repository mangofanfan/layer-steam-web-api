<script setup lang="ts">
/**
 * steam-owned-game-library
 *
 * Display your steam library with grid layout. Each game is displayed through a <steam-owned-game-card> component.
 *
 * Each <steam-owned-game-card> component works through an useFetch call. See that component to learn more.
 *
 * @component
 */
import "temporal-polyfill/global";
import type { SteamLanguage } from "#layers/steam-web-api/shared/schemas/steam-api/language.ts";

type GamesItem = SteamGameData | number;
interface Props {
  features?: number[];
  language?: SteamLanguage;
  showAppid?: boolean;
  games?: GamesItem[];
}

const {
  features: _features = [],
  language = "english",
  showAppid = false,
  games = [],
} = defineProps<Props>();

const features = ref<GamesItem[]>([]);
const items = ref<GamesItem[]>([]);

watch(
  () => games,
  (newGames) => {
    const result_features: GamesItem[] = [];
    const result_items: GamesItem[] = [];

    newGames.map((game) => {
      if (_features.includes(typeof game === "number" ? game : game.appid)) {
        result_features.push(game);
      } else {
        result_items.push(game);
      }
    });

    features.value = result_features;
    items.value = result_items;
  },
  { immediate: true },
);
</script>

<template>
  <div class="flex flex-col">
    <div class="grid grid-cols-1 lg:grid-cols-2">
      <div class="p-2" v-for="item of features" :key="typeof item === 'number' ? item : item.appid">
        <steam-owned-game-card show-screenshot show-dlc :language :show-appid :game="item" />
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <div class="p-2" v-for="item of items" :key="typeof item === 'number' ? item : item.appid">
        <steam-owned-game-card :language :show-appid :game="item" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
