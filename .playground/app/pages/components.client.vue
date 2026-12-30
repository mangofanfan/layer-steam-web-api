<script setup lang="ts">
import { Alert, SteamOwnedGameCard, SteamOwnedGameLibrary } from "#components";

const { data } = useFetch("/api/bundle/steam/readme", {
  method: "GET",
  query: { path: "components.md" },
});
</script>

<template>
  <markdown-document
    :value="data"
    :components="{
      'steam-owned-game-card': SteamOwnedGameCard,
      'steam-owned-game-library': SteamOwnedGameLibrary,
      alert: Alert,
    }"
  />
</template>

<style scoped></style>
