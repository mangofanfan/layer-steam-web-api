<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const items = [
  {
    label: "Home",
    to: "/",
    icon: "lucide:home",
  },
  {
    label: "Endpoints",
    to: "/endpoints",
    icon: "lucide:link-interlocked",
  },
  {
    label: "Components",
    to: "/components",
    icon: "lucide:component",
  },
  {
    label: "Changelog",
    to: "/changelog",
    icon: "lucide:clock-4",
  },
] satisfies NavigationMenuItem[];
</script>

<template>
  <u-app>
    <u-header title="Layer Steam Web API">
      <template #body>
        <u-navigation-menu :items orientation="vertical" />
      </template>
      <template #default>
        <u-navigation-menu :items highlight />
      </template>
    </u-header>

    <u-main>
      <u-container class="pt-6">
        <nuxt-page />
      </u-container>
    </u-main>
  </u-app>
</template>

<style></style>
