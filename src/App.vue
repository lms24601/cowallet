<script setup lang="ts">
import { computed } from "vue";
import { useTheme } from "vuetify";
import { useAppStore } from "@/stores/app";

const app = useAppStore();
const theme = useTheme();

const currentTheme = computed(() => app.theme);

function toggleTheme() {
  const next = currentTheme.value === "light" ? "dark" : "light";
  app.setTheme(next);
  theme.global.name.value = next;
}
</script>

<template>
  <v-app :theme="currentTheme">
    <v-app-bar density="compact">
      <v-app-bar-title>CoWallet</v-app-bar-title>
      <v-spacer />
      <v-btn icon @click="toggleTheme">
        <v-icon>{{ currentTheme === "light" ? "mdi-weather-night" : "mdi-weather-sunny" }}</v-icon>
      </v-btn>
    </v-app-bar>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
