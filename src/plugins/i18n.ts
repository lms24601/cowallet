import { createI18n } from "vue-i18n";
import en from "@/lang/en";
import zh from "@/lang/zh";

export type LocaleCode = "en" | "zh";

export function detectLocale(): LocaleCode {
  if (typeof navigator !== "undefined" && navigator.language?.includes("zh")) {
    return "zh";
  }
  return "en";
}

export function createAppI18n(locale: LocaleCode = detectLocale()) {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: "en",
    messages: { en, zh },
  });
}
