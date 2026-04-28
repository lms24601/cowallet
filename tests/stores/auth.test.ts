import { describe, expect, it, beforeEach, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useAuthStore } from "@/stores/auth";

describe("auth store", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("starts logged out", () => {
    const auth = useAuthStore();
    expect(auth.isLogged).toBe(false);
    expect(auth.token).toBe("");
    expect(auth.me).toBeNull();
  });

  it("setToken makes isLogged true", () => {
    const auth = useAuthStore();
    auth.setToken("xyz");
    expect(auth.isLogged).toBe(true);
    expect(auth.token).toBe("xyz");
  });

  it("logout clears token and me", () => {
    const auth = useAuthStore();
    auth.setToken("xyz");
    auth.setMe({
      user_id: "u",
      full_name: "n",
      avatar_url: "",
      identity_number: "1",
    });
    auth.logout();
    expect(auth.isLogged).toBe(false);
    expect(auth.me).toBeNull();
  });

  it("loadMe calls api.me() and stores the result", async () => {
    const auth = useAuthStore();
    const fakeMe = {
      user_id: "u1",
      full_name: "Alice",
      avatar_url: "",
      identity_number: "42",
    };
    const api = { me: vi.fn().mockResolvedValue(fakeMe) } as any;
    auth.setToken("t");
    await auth.loadMe(api);
    expect(api.me).toHaveBeenCalled();
    expect(auth.me).toEqual(fakeMe);
  });
});
