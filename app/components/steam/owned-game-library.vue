<script setup lang="ts">
import "temporal-polyfill/global";
import type {
  SteamOwnedGameLibraryGame,
  SteamOwnedGameLibraryProps,
} from "../../types/steam/owned-game-library";

const {
  features: _features = [],
  language = "english",
  showAppid = false,
  games = [],
} = defineProps<SteamOwnedGameLibraryProps>();

const features = ref<SteamOwnedGameLibraryGame[]>([]);
const items = ref<SteamOwnedGameLibraryGame[]>([]);

watch(
  () => games,
  (newGames) => {
    const result_features: SteamOwnedGameLibraryGame[] = [];
    const result_items: SteamOwnedGameLibraryGame[] = [];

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
