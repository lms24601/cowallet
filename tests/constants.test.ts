import { describe, expect, it } from "vitest";
import { CLIENT_ID, API_BASE, OAUTH_URL, IS_PROD } from "@/constants";

describe("constants", () => {
  it("defaults API_BASE to api.mixin.one", () => {
    expect(API_BASE).toBe("https://api.mixin.one");
  });

  it("defaults OAUTH_URL to fox.one proxy", () => {
    expect(OAUTH_URL).toBe("https://mixin-oauth.fox.one");
  });

  it("exposes a non-empty CLIENT_ID", () => {
    expect(CLIENT_ID).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("derives IS_PROD from VITE_APP_ENV", () => {
    expect(typeof IS_PROD).toBe("boolean");
  });
});
