import type { AxiosInstance } from "axios";

export interface ApiClients {
  oauth: AxiosInstance;
  api: AxiosInstance;
}

export interface OAuthTokenRequest {
  code: string;
  client_id: string;
}

export interface OAuthTokenResponse {
  access_token: string;
  scope: string;
}

export interface MixinUser {
  user_id: string;
  full_name: string;
  avatar_url: string;
  identity_number: string;
  session_id?: string;
}

export function createApi(clients: ApiClients) {
  const { oauth, api } = clients;
  return {
    oauth: {
      token: (data: OAuthTokenRequest): Promise<OAuthTokenResponse> =>
        oauth.post("/oauth/token", data),
    },
    me: (): Promise<MixinUser> => api.get("/me"),
  };
}

export type Api = ReturnType<typeof createApi>;
