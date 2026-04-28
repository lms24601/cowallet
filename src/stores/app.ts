import { defineStore } from "pinia";

export type ThemeMode = "light" | "dark";
export type Locale = "en" | "zh";

interface AppState {
  theme: ThemeMode;
  locale: Locale;
}

export const useAppStore = defineStore("app", {
  state: (): AppState => ({
    theme: "light",
    locale: "en",
  }),
  actions: {
    setTheme(theme: ThemeMode) {
      this.theme = theme;
    },
    setLocale(locale: Locale) {
      this.locale = locale;
    },
  },
  persist: true,
});
