export const IS_PROD = import.meta.env.VITE_APP_ENV === "prod";

export const API_BASE = import.meta.env.VITE_API_BASE || "https://api.mixin.one";

export const OAUTH_URL =
  import.meta.env.VITE_OAUTH_URL || "https://mixin-oauth.fox.one";

const CLIENT_ID_PROD = "8e9e520c-b002-4bfe-b989-3f18d8d6e273";
const CLIENT_ID_DEV = "0690b112-e607-4493-b1f0-7a39cf14bad6";

export const CLIENT_ID =
  import.meta.env.VITE_CLIENT_ID || (IS_PROD ? CLIENT_ID_PROD : CLIENT_ID_DEV);

export const TOKEN = import.meta.env.VITE_TOKEN || "";

export const ASSET_UPDATE_TIMEOUT = 5 * 60 * 1000;
