<script setup lang="ts">
import { onMounted, ref, inject } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { CLIENT_ID } from "@/constants";
import type { Api } from "@/services/api";

const router = useRouter();
const auth = useAuthStore();
const api = inject<Api>("api")!;
const errorMsg = ref("");

function readCode(): string | null {
  const search = new URLSearchParams(window.location.search);
  if (search.get("code")) return search.get("code");
  const hashQuery = window.location.hash.includes("?")
    ? new URLSearchParams(window.location.hash.split("?")[1])
    : null;
  return hashQuery?.get("code") ?? null;
}

onMounted(async () => {
  // If already logged in (e.g. reload after successful exchange), go home
  if (auth.isLogged) {
    router.replace({ name: "home" });
    return;
  }
  const code = readCode();
  if (!code) {
    errorMsg.value = "Missing OAuth code";
    return;
  }
  try {
    const resp = await api.oauth.token({ code, client_id: CLIENT_ID });
    auth.setToken(resp.access_token);
    await auth.loadMe(api);
    // Clear consumed code from URL so reload doesn't re-use it
    window.history.replaceState({}, "", window.location.origin + window.location.pathname + "#/");
    router.replace({ name: "home" });
  } catch (e: any) {
    errorMsg.value = e?.description ?? "Login failed";
  }
});
</script>

<template>
  <v-container class="d-flex flex-column align-center justify-center" style="min-height: 80vh">
    <template v-if="errorMsg">
      <v-alert type="error">{{ errorMsg }}</v-alert>
      <v-btn class="mt-4" @click="router.replace({ name: 'login' })">
        {{ $t("common.cancel") }}
      </v-btn>
    </template>
    <template v-else>
      <v-progress-circular indeterminate color="primary" />
      <div class="mt-4">{{ $t("common.loading") }}</div>
    </template>
  </v-container>
</template>
