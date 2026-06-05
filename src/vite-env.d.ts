/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EXPERIAN_API_URL?: string;
  readonly VITE_REQUEST_OTP_API_URL?: string;
  readonly VITE_VERIFY_OTP_API_URL?: string;
  readonly VITE_SUBMIT_PHONE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
