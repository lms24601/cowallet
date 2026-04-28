<script setup lang="ts">
import { CLIENT_ID } from "@/constants";

function startOAuth() {
  const url = new URL("https://mixin.one/oauth/authorize");
  url.searchParams.set("client_id", CLIENT_ID);
  url.searchParams.set("scope", "PROFILE:READ ASSETS:READ MESSAGES:REPRESENT");
  url.searchParams.set("response_type", "code");
  url.searchParams.set("return_to", "");
  window.location.href = url.toString();
}
</script>

<template>
  <v-container class="d-flex flex-column align-center justify-center" style="min-height: 80vh">
    <h1 class="text-h4 mb-6">{{ $t("auth.welcome") }}</h1>
    <v-btn color="primary" size="large" @click="startOAuth">
      {{ $t("auth.cta") }}
    </v-btn>
  </v-container>
</template>
