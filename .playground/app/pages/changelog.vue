<script setup lang="ts">
const { data } = useFetch("/api/bundle/steam/readme", {
  method: "GET",
  query: { path: "changelog.md" },
});
</script>

<template>
  <markdown-document :value="data" />
</template>

<style scoped></style>
