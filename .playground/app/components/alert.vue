<script setup lang="ts">
interface Props {
  title?: string;
  description?: string;
  color?: "primary" | "secondary" | "info" | "success" | "warning" | "error";
  variant?: "solid" | "soft" | "outline" | "subtle";
}

const { title = "Tip", description, color = "primary", variant = "subtle" } = defineProps<Props>();
</script>

<template>
  <u-alert :title :description :color :variant icon="lucide:circle-exclamation-point">
    <template #description> <slot />{{ description }} </template>
  </u-alert>
</template>

<style scoped></style>
