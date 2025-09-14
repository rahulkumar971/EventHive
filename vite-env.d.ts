/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string
  // you can add more environment variables here if you need them
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}