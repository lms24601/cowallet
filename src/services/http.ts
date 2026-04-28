import axios, { type AxiosInstance } from "axios";

export interface HttpOptions {
  baseURL: string;
  getToken?: () => string | null;
}

export interface MixinError {
  code: number | string;
  description: string;
  status?: number;
  extra?: unknown;
}

export function createHttpClient(opts: HttpOptions): AxiosInstance {
  const instance = axios.create({
    baseURL: opts.baseURL,
    timeout: 30_000,
  });

  instance.interceptors.request.use((config) => {
    const token = opts.getToken?.();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => {
      const body = response.data;
      if (body && typeof body === "object" && "error" in body && body.error) {
        return Promise.reject(body.error as MixinError);
      }
      if (body && typeof body === "object" && "data" in body) {
        return body.data;
      }
      return body;
    },
    (error) => {
      const envelope = error.response?.data?.error;
      if (envelope) {
        return Promise.reject(envelope as MixinError);
      }
      return Promise.reject({
        code: error.response?.status ?? 0,
        description: error.message ?? "Network error",
      } as MixinError);
    },
  );

  return instance;
}
