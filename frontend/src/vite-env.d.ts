/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public origin the AR QR codes should point to (set at build/deploy time). */
  readonly VITE_PUBLIC_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
