interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_CAM_PROTO?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}