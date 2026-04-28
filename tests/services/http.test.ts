import { describe, expect, it, vi } from "vitest";
import { createHttpClient } from "@/services/http";

describe("createHttpClient", () => {
  it("returns an axios instance with the given baseURL", () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    expect(client.defaults.baseURL).toBe("https://example.test");
  });

  it("attaches the Authorization header when a token getter returns one", async () => {
    const getToken = vi.fn(() => "test-token");
    const client = createHttpClient({
      baseURL: "https://example.test",
      getToken,
    });

    const config = await client.interceptors.request.handlers![0]!.fulfilled({
      headers: {},
    } as any);

    expect(getToken).toHaveBeenCalled();
    expect(config.headers.Authorization).toBe("Bearer test-token");
  });

  it("omits Authorization when token getter returns null", async () => {
    const client = createHttpClient({
      baseURL: "https://example.test",
      getToken: () => null,
    });
    const config = await client.interceptors.request.handlers![0]!.fulfilled({
      headers: {},
    } as any);
    expect(config.headers.Authorization).toBeUndefined();
  });

  it("unwraps `.data.data` on success", async () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    const handler = client.interceptors.response.handlers![0]!.fulfilled;
    const result = await handler({ data: { data: { foo: "bar" } } } as any);
    expect(result).toEqual({ foo: "bar" });
  });

  it("rejects with `.data.error` on Mixin error envelope", async () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    const handler = client.interceptors.response.handlers![0]!.fulfilled;
    await expect(
      handler({
        data: { error: { code: 401, description: "unauthorized" } },
      } as any),
    ).rejects.toMatchObject({ code: 401, description: "unauthorized" });
  });

  it("returns null when response is `{ data: null }` (intentional null payload)", async () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    const handler = client.interceptors.response.handlers![0]!.fulfilled;
    const result = await handler({ data: { data: null } } as any);
    expect(result).toBeNull();
  });

  it("returns the body unchanged when response has no envelope", async () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    const handler = client.interceptors.response.handlers![0]!.fulfilled;
    const result = await handler({ data: "raw string body" } as any);
    expect(result).toBe("raw string body");
  });

  it("normalizes axios network errors into MixinError shape", async () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    const onRejected = client.interceptors.response.handlers![0]!.rejected!;
    await expect(
      onRejected({
        message: "Network Error",
        response: undefined,
      }),
    ).rejects.toMatchObject({ code: 0, description: "Network Error" });
  });

  it("normalizes axios HTTP errors with envelope into MixinError", async () => {
    const client = createHttpClient({ baseURL: "https://example.test" });
    const onRejected = client.interceptors.response.handlers![0]!.rejected!;
    await expect(
      onRejected({
        message: "Request failed",
        response: { status: 500, data: { error: { code: 50001, description: "boom" } } },
      }),
    ).rejects.toMatchObject({ code: 50001, description: "boom" });
  });
});
