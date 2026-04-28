import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPersistedState from "pinia-plugin-persistedstate";
import App from "@/App.vue";
import { createAppRouter } from "@/router";
import { createAppVuetify } from "@/plugins/vuetify";
import { createAppI18n, detectLocale } from "@/plugins/i18n";
import { createHttpClient } from "@/services/http";
import { createApi } from "@/services/api";
import { useAuthStore } from "@/stores/auth";
import { useAppStore } from "@/stores/app";
import { API_BASE, OAUTH_URL } from "@/constants";

function bridgeOAuthCode() {
  // Skip if user is already mid-flow on the auth route (preserve hash code)
  if (window.location.hash.startsWith("#/auth")) return;
  const search = new URLSearchParams(window.location.search);
  const code = search.get("code");
  if (!code) return;
  const newUrl =
    window.location.origin + window.location.pathname + `#/auth?code=${code}`;
  window.history.replaceState({}, "", newUrl);
}

async function bootstrap() {
  bridgeOAuthCode();

  const app = createApp(App);

  const pinia = createPinia();
  pinia.use(piniaPersistedState);
  app.use(pinia);

  // Stores need an active pinia — pass it explicitly to be safe outside setup()
  const authStore = useAuthStore(pinia);
  const appStore = useAppStore(pinia);

  const oauthClient = createHttpClient({ baseURL: OAUTH_URL });
  const apiClient = createHttpClient({
    baseURL: API_BASE,
    getToken: () => authStore.token || null,
  });
  const api = createApi({ oauth: oauthClient, api: apiClient });

  app.provide("api", api);
  app.use(createAppVuetify());
  // First-run locale detection: if persistedstate hasn't restored a stored locale,
  // localStorage will not contain "app". Detect from browser instead.
  const persistedApp = localStorage.getItem("app");
  if (!persistedApp) {
    appStore.setLocale(detectLocale());
  }
  app.use(createAppI18n(appStore.locale));
  app.use(createAppRouter());

  app.mount("#app");
}

bootstrap();
