import { defineStore } from "pinia";
import type { Api, MixinUser } from "@/services/api";

interface AuthState {
  token: string;
  me: MixinUser | null;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: "",
    me: null,
  }),

  getters: {
    isLogged: (s): boolean => s.token.length > 0,
  },

  actions: {
    setToken(token: string) {
      this.token = token;
    },
    setMe(me: MixinUser) {
      this.me = me;
    },
    logout() {
      this.token = "";
      this.me = null;
    },
    async loadMe(api: Api) {
      const me = await api.me();
      this.me = me;
      return me;
    },
  },

  persist: {
    paths: ["token", "me"],
  },
});
