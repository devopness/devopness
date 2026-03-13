/// <reference types="vite/client" />

/**
 * Why this file exists:
 * This file is officially required by Vite and TypeScript to provide type definitions
 * for the `import.meta.env` object. By default, TypeScript does not know what is inside
 * `import.meta.env`, so using `import.meta.env.VITE_VAR_NAME` throws a TS2339 error.
 *
 * This interface explicitly declares all available environment variables mapped in our `.env` files,
 * ensuring strict type-safety and autocompletion across the codebase without having to cast them manually.
 */
interface ImportMetaEnv {
  readonly VITE_DEVOPNESS_URL_API: string
  readonly VITE_DEVOPNESS_URL_WEB_APP: string
  readonly VITE_DEVOPNESS_WEB_APP_HOMEPAGE: string
  readonly VITE_DEVOPNESS_URL_SITE: string
  readonly VITE_DEVOPNESS_URL_DOCS: string
  readonly VITE_DEVOPNESS_URL_PRICING: string
  readonly VITE_DEVOPNESS_URL_COMMUNITY_DISCORD: string
  readonly VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT: string
  readonly VITE_DEVOPNESS_URL_PRIVACY_POLICY: string
  readonly VITE_DEVOPNESS_URL_TERMS_OF_SERVICE: string
  readonly VITE_DEVOPNESS_URL_ASSETS?: string
  readonly VITE_ANALYTICS_SEGMENT_WRITE_KEY?: string
  readonly VITE_PRODUCT_FRUITS_WORKSPACE_ID?: string
  readonly VITE_PRODUCT_FRUITS_CHECKLIST_ID?: string
  readonly VITE_CLERK_PUBLISHABLE_KEY: string
  readonly VITE_PADDLE_CLIENT_SIDE_TOKEN: string
  readonly VITE_PADDLE_ENVIRONMENT: 'sandbox' | 'production'
  readonly VITE_SKIP_ENV_VALIDATION?: string
  readonly VITE_ENVIRONMENT?: string
  readonly VITE_DESTINATION_DIRECTORY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
