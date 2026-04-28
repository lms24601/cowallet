import { describe, expect, it, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useAppStore } from "@/stores/app";

describe("app store", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("defaults to light theme and en locale", () => {
    const app = useAppStore();
    expect(app.theme).toBe("light");
    expect(app.locale).toBe("en");
  });

  it("setTheme toggles theme", () => {
    const app = useAppStore();
    app.setTheme("dark");
    expect(app.theme).toBe("dark");
  });

  it("setLocale changes locale", () => {
    const app = useAppStore();
    app.setLocale("zh");
    expect(app.locale).toBe("zh");
  });
});
