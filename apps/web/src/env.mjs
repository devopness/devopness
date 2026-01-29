import { z } from 'zod'

const envVariables = z.object({
  // Legacy variables
  DEVOPNESS_URL_API: z.string().url(),
  DEVOPNESS_URL_WEB_APP: z.string().url(),
  DEVOPNESS_URL_SITE: z.string().url(),
  DEVOPNESS_URL_DOCS: z.string().url(),
  DEVOPNESS_URL_PRICING: z.string().url(),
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

  // New variables with NEXT_PUBLIC_ prefix
  NEXT_PUBLIC_DEVOPNESS_URL_API: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_WEB_APP: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_SITE: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_DOCS: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_PRICING: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_COMMUNITY_SUPPORT: z.string().url().includes('github'),
  NEXT_PUBLIC_DEVOPNESS_URL_PRIVACY_POLICY: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_TERMS_OF_SERVICE: z.string().url(),
  NEXT_PUBLIC_DEVOPNESS_URL_ASSETS: z.string().url().optional(),
  NEXT_PUBLIC_ANALYTICS_SEGMENT_WRITE_KEY: z.string().optional(),
  NEXT_PUBLIC_PRODUCT_FRUITS_WORKSPACE_ID: z.string().optional(),
  NEXT_PUBLIC_PRODUCT_FRUITS_CHECKLIST_ID: z.string().optional(),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string(),
  NEXT_PUBLIC_PADDLE_CLIENT_SIDE_TOKEN: z.string(),
  NEXT_PUBLIC_PADDLE_ENVIRONMENT: z.enum([
    'sandbox',
    'production',
  ])
})

const shouldSkipValidation =
  !!process.env.NEXT_PUBLIC_SKIP_ENV_VALIDATION &&
  process.env.NEXT_PUBLIC_SKIP_ENV_VALIDATION !== 'false' &&
  process.env.NEXT_PUBLIC_SKIP_ENV_VALIDATION !== '0'

if (!shouldSkipValidation) {
  const parsed = envVariables.safeParse(process.env)
  if (parsed.success === false) {
    console.error(
      '❌ Invalid environment variables:',
      parsed.error.flatten().fieldErrors
    )
    throw new Error('Invalid environment variables')
  }
}

export { envVariables }
