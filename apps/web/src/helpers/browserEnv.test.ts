import { getBrowserEnvIssues } from './browserEnv'

/**
 * These tests protect the browser-only startup gate from regressing.
 */
describe('getBrowserEnvIssues', () => {
  /**
   * A clean env should let the app continue to auth and routing.
   */
  it('returns no issues when browser env is valid', () => {
    const issues = getBrowserEnvIssues({
      VITE_DEVOPNESS_URL_WEB_APP: 'https://app.devopness.com',
      VITE_DEVOPNESS_WEB_APP_HOMEPAGE: 'https://devopness.com',
      VITE_DEVOPNESS_URL_SITE: 'https://devopness.com',
      VITE_DEVOPNESS_URL_DOCS: 'https://docs.devopness.com',
      VITE_DEVOPNESS_URL_PRICING: 'https://devopness.com/pricing',
      VITE_DEVOPNESS_URL_COMMUNITY_DISCORD:
        'https://discord.com/invite/devopness',
      VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT:
        'https://github.com/devopness/devopness/issues',
      VITE_DEVOPNESS_URL_PRIVACY_POLICY: 'https://devopness.com/privacy',
      VITE_DEVOPNESS_URL_TERMS_OF_SERVICE: 'https://devopness.com/terms',
      VITE_CLERK_PUBLISHABLE_KEY: 'pk_test_123',
      VITE_PADDLE_CLIENT_SIDE_TOKEN: 'token-123',
      VITE_PADDLE_ENVIRONMENT: 'sandbox',
    } as ImportMetaEnv)

    expect(issues).toEqual([])
  })

  /**
   * Missing and malformed values should be surfaced as banner rows.
   */
  it('reports missing and invalid browser env values', () => {
    const issues = getBrowserEnvIssues({
      VITE_DEVOPNESS_URL_WEB_APP: 'not-a-url',
      VITE_DEVOPNESS_WEB_APP_HOMEPAGE: '',
      VITE_DEVOPNESS_URL_SITE: '',
      VITE_DEVOPNESS_URL_DOCS: 'https://docs.devopness.com',
      VITE_DEVOPNESS_URL_PRICING: 'https://devopness.com/pricing',
      VITE_DEVOPNESS_URL_COMMUNITY_DISCORD: 'https://example.com',
      VITE_DEVOPNESS_URL_COMMUNITY_SUPPORT:
        'https://github.com/devopness/devopness/issues',
      VITE_DEVOPNESS_URL_PRIVACY_POLICY: 'https://devopness.com/privacy',
      VITE_DEVOPNESS_URL_TERMS_OF_SERVICE: 'https://devopness.com/terms',
      VITE_CLERK_PUBLISHABLE_KEY: '',
      VITE_PADDLE_CLIENT_SIDE_TOKEN: 'token-123',
      VITE_PADDLE_ENVIRONMENT: 'sandbox',
    } as ImportMetaEnv)

    expect(issues).toEqual([
      {
        envVar: 'VITE_DEVOPNESS_URL_WEB_APP',
        description: 'Used by browser navigation and in-app redirects.',
        state: 'invalid',
      },
      {
        envVar: 'VITE_DEVOPNESS_WEB_APP_HOMEPAGE',
        description: 'Used by home and logo links in the shell.',
        state: 'missing',
      },
      {
        envVar: 'VITE_DEVOPNESS_URL_SITE',
        description: 'Used by browser links to the public Devopness site.',
        state: 'missing',
      },
      {
        envVar: 'VITE_DEVOPNESS_URL_COMMUNITY_DISCORD',
        description: 'Used by browser support links to the community Discord.',
        state: 'invalid',
      },
      {
        envVar: 'VITE_CLERK_PUBLISHABLE_KEY',
        description: 'Required for Clerk to initialize in the browser.',
        state: 'missing',
      },
    ])
  })
})
