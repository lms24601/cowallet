<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const me = computed(() => auth.me);

function handleLogout() {
  auth.logout();
  router.replace({ name: "login" });
}
</script>

<template>
  <v-container>
    <v-card v-if="me" class="pa-6">
      <div class="d-flex align-center mb-4">
        <v-avatar size="64" class="mr-4">
          <v-img :src="me.avatar_url" />
        </v-avatar>
        <div>
          <div class="text-h6">{{ $t("home.greeting", { name: me.full_name }) }}</div>
          <div class="text-body-2 text-medium-emphasis">
            {{ $t("home.your_id", { id: me.identity_number }) }}
          </div>
        </div>
      </div>
      <v-btn color="error" variant="outlined" @click="handleLogout">
        {{ $t("common.logout") }}
      </v-btn>
    </v-card>
  </v-container>
</template>
