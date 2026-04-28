import { describe, expect, it } from "vitest";
import MockAdapter from "axios-mock-adapter";
import { createApi } from "@/services/api";
import { createHttpClient } from "@/services/http";

describe("api service", () => {
  it("oauth.token() POSTs to /oauth/token on the OAUTH host", async () => {
    const oauth = createHttpClient({ baseURL: "https://oauth.test" });
    const mock = new MockAdapter(oauth);
    mock.onPost("/oauth/token").reply(200, {
      data: { access_token: "abc", scope: "PROFILE:READ" },
    });
    const api = createApi({
      oauth,
      api: createHttpClient({ baseURL: "https://api.test" }),
    });
    const result = await api.oauth.token({ code: "x", client_id: "y" });
    expect(result.access_token).toBe("abc");
  });

  it("me() GETs /me on the API host", async () => {
    const api = createHttpClient({ baseURL: "https://api.test" });
    const mock = new MockAdapter(api);
    mock.onGet("/me").reply(200, {
      data: { user_id: "u1", full_name: "Alice" },
    });
    const svc = createApi({
      oauth: createHttpClient({ baseURL: "https://oauth.test" }),
      api,
    });
    const me = await svc.me();
    expect(me.user_id).toBe("u1");
  });
});
