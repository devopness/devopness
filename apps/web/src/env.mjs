import { z } from 'zod'

const envVariables = z.object({
  // Legacy variables
  DEVOPNESS_URL_API: z.string().url(),
  DEVOPNESS_URL_WEB_APP: z.string().url(),
  DEVOPNESS_WEB_APP_HOMEPAGE: z.string(),
  DEVOPNESS_URL_SITE: z.string().url(),
  DEVOPNESS_URL_DOCS: z.string().url(),
  DEVOPNESS_URL_PRICING: z.string().url(),
  DEVOPNESS_URL_COMMUNITY_DISCORD: z.string().url().includes('discord'),
  DEVOPNESS_URL_COMMUNITY_SUPPORT: z.string().url().includes('github'),
  DEVOPNESS_URL_PRIVACY_POLICY: z.string().url(),
  DEVOPNESS_URL_TERMS_OF_SERVICE: z.string().url(),
  DEVOPNESS_URL_ASSETS: z.string().url().optional(),
  ANALYTICS_SEGMENT_WRITE_KEY: z.string().optional(),
  PRODUCT_FRUITS_WORKSPACE_ID: z.string().optional(),
  PRODUCT_FRUITS_CHECKLIST_ID: z.string().optional(),
  CLERK_PUBLISHABLE_KEY: z.string(),
  PADDLE_CLIENT_SIDE_TOKEN: z.string(),
  PADDLE_ENVIRONMENT: z.enum([
    'sandbox',
    'production',
  ]),

  // Public variables, made accessible by browser code, by using the `VITE_` prefix
  // (This is the standard pattern recommended by Vite documentation)
  VITE_DEVOPNESS_URL_API: z.string().url(),
  VITE_DEVOPNESS_URL_WEB_APP: z.string().url(),
  VITE_DEVOPNESS_WEB_APP_HOMEPAGE: z.string(),
  VITE_DEVOPNESS_URL_SITE: z.string().url(),
  VITE_DEVOPNESS_URL_DOCS: z.string().url(),
  VITE_DEVOPNESS_URL_PRICING: z.string().url(),
  VITE_DEVOPNESS_URL_COMMUNITY_DISCORD: z.string().url().includes('discord'),
  VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT: z.string().url().includes('github'),
  VITE_DEVOPNESS_URL_PRIVACY_POLICY: z.string().url(),
  VITE_DEVOPNESS_URL_TERMS_OF_SERVICE: z.string().url(),
  VITE_DEVOPNESS_URL_ASSETS: z.string().url().optional(),
  VITE_ANALYTICS_SEGMENT_WRITE_KEY: z.string().optional(),
  VITE_PRODUCT_FRUITS_WORKSPACE_ID: z.string().optional(),
  VITE_PRODUCT_FRUITS_CHECKLIST_ID: z.string().optional(),
  VITE_CLERK_PUBLISHABLE_KEY: z.string(),
  VITE_PADDLE_CLIENT_SIDE_TOKEN: z.string(),
  VITE_PADDLE_ENVIRONMENT: z.enum([
    'sandbox',
    'production',
  ]),
})

const shouldSkipValidation =
  !!process.env.VITE_SKIP_ENV_VALIDATION &&
  process.env.VITE_SKIP_ENV_VALIDATION !== 'false' &&
  process.env.VITE_SKIP_ENV_VALIDATION !== '0'

if (!shouldSkipValidation) {
  // We validate against process.env to maintain compatibility with Node.js scripts (e.g. `check:env`)
  const parsed = envVariables.safeParse(process.env)
  if (parsed.success === false) {
    throw new Error(
      `Invalid environment variables: ${JSON.stringify(parsed.error.flatten().fieldErrors)}`
    )
  }
}

export { envVariables }
