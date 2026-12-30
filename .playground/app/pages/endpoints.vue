<script setup lang="ts">
import { Alert } from "#components";

const { data } = useFetch("/api/bundle/steam/readme", {
  method: "GET",
  query: { path: "endpoints.md" },
});
</script>

<template>
  <markdown-document
    :value="data"
    :components="{
      alert: Alert,
    }"
  />
</template>

<style scoped></style>
