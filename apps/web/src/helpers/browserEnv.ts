/**
 * Browser env validation lives here so the app can fail before auth starts.
 *
 * Keep this focused on variables the browser truly needs at runtime. Build
 * scripts can still use the broader Node validation in `src/env.mjs`.
 */
type BrowserEnvName =
  | 'VITE_DEVOPNESS_URL_WEB_APP'
  | 'VITE_DEVOPNESS_WEB_APP_HOMEPAGE'
  | 'VITE_DEVOPNESS_URL_SITE'
  | 'VITE_DEVOPNESS_URL_DOCS'
  | 'VITE_DEVOPNESS_URL_PRICING'
  | 'VITE_DEVOPNESS_URL_COMMUNITY_DISCORD'
  | 'VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT'
  | 'VITE_DEVOPNESS_URL_PRIVACY_POLICY'
  | 'VITE_DEVOPNESS_URL_TERMS_OF_SERVICE'
  | 'VITE_CLERK_PUBLISHABLE_KEY'
  | 'VITE_PADDLE_CLIENT_SIDE_TOKEN'
  | 'VITE_PADDLE_ENVIRONMENT'

interface BrowserEnvRequirement {
  /** The env var checked in the browser */
  envVar: BrowserEnvName
  /** Short text shown to explain why the value matters */
  description: string
  /** Returns true when the value is safe to use in the browser */
  isValid: (value: string) => boolean
}

interface BrowserEnvIssue {
  /** The env var that needs attention */
  envVar: BrowserEnvName
  /** Human-readable reason that shows in the banner */
  description: string
  /** We only distinguish between missing and present-but-bad values */
  state: 'missing' | 'invalid'
}

/**
 * Each entry describes one browser-time variable that can block startup.
 *
 * The list is explicit so the banner can show one clear row per problem.
 */
const browserEnvRequirements: BrowserEnvRequirement[] = [
  {
    envVar: 'VITE_DEVOPNESS_URL_WEB_APP',
    description: 'Used by browser navigation and in-app redirects.',
    isValid: isUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_WEB_APP_HOMEPAGE',
    description: 'Used by home and logo links in the shell.',
    isValid: isNonEmptyString,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_SITE',
    description: 'Used by browser links to the public Devopness site.',
    isValid: isUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_DOCS',
    description: 'Used by help links and support documentation.',
    isValid: isUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_PRICING',
    description: 'Used by pricing links in the app shell.',
    isValid: isUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_COMMUNITY_DISCORD',
    description: 'Used by browser support links to the community Discord.',
    isValid: isDiscordUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT',
    description: 'Used by browser support links to the GitHub tracker.',
    isValid: isGithubUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_PRIVACY_POLICY',
    description: 'Used by footer links in the browser shell.',
    isValid: isUrl,
  },
  {
    envVar: 'VITE_DEVOPNESS_URL_TERMS_OF_SERVICE',
    description: 'Used by footer links in the browser shell.',
    isValid: isUrl,
  },
  {
    envVar: 'VITE_CLERK_PUBLISHABLE_KEY',
    description: 'Required for Clerk to initialize in the browser.',
    isValid: isNonEmptyString,
  },
  {
    envVar: 'VITE_PADDLE_CLIENT_SIDE_TOKEN',
    description:
      'Required for billing screens that load Paddle in the browser.',
    isValid: isNonEmptyString,
  },
  {
    envVar: 'VITE_PADDLE_ENVIRONMENT',
    description: 'Required for billing screens that configure Paddle.',
    isValid: isPaddleEnvironment,
  },
]

/**
 * Check whether a string has usable content after trimming whitespace.
 */
function isNonEmptyString(value: string) {
  return value.trim().length > 0
}

/**
 * Check whether a string is a valid absolute URL.
 */
function isUrl(value: string) {
  const trimmedValue = value.trim()
  if (!trimmedValue) return false

  try {
    new URL(trimmedValue)
    return true
  } catch {
    return false
  }
}

/**
 * Keep Discord URLs tight so support links point to the expected community.
 */
function isDiscordUrl(value: string) {
  return isUrl(value) && value.includes('discord')
}

/**
 * Keep GitHub URLs tight so support links point to the expected tracker.
 */
function isGithubUrl(value: string) {
  return isUrl(value) && value.includes('github')
}

/**
 * Paddle only accepts these two runtime modes in this app.
 */
function isPaddleEnvironment(value: string) {
  return value === 'sandbox' || value === 'production'
}

/**
 * Collect browser-time env issues and keep the result easy for the banner to render.
 *
 * We return a flat list so the UI can show one row per problem without needing
 * to know about validation rules.
 */
function getBrowserEnvIssues(
  env: ImportMetaEnv = import.meta.env
): BrowserEnvIssue[] {
  return browserEnvRequirements.reduce<BrowserEnvIssue[]>(
    (issues, { envVar, description, isValid }) => {
      const value = env[envVar]

      if (!value?.trim()) {
        issues.push({
          envVar,
          description,
          state: 'missing',
        })
        return issues
      }

      if (!isValid(value)) {
        issues.push({
          envVar,
          description,
          state: 'invalid',
        })
        return issues
      }

      return issues
    },
    []
  )
}

export type { BrowserEnvIssue, BrowserEnvName }
export { browserEnvRequirements, getBrowserEnvIssues }
