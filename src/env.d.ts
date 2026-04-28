/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV: "prod" | "develop";
  readonly VITE_API_BASE: string;
  readonly VITE_OAUTH_URL: string;
  readonly VITE_CLIENT_ID: string;
  readonly VITE_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.vue" {
  import { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
