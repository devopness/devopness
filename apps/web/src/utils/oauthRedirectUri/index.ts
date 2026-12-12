/**
 * OAuth clients such as Cursor and Kilo register custom schemes, so this only
 * rejects protocols that could execute script instead of restricting to http(s).
 */
const BLOCKED_REDIRECT_URI_PROTOCOLS = new Set([
  'javascript:',
  'data:',
  'vbscript:',
])

function parseRedirectUri(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) {
    return null
  }

  try {
    const url = new URL(value)

    if (BLOCKED_REDIRECT_URI_PROTOCOLS.has(url.protocol.toLowerCase())) {
      return null
    }

    return url.toString()
  } catch {
    return null
  }
}

function redirectToOAuthClient(redirectUri: string): void {
  window.location.assign(redirectUri)
}

export { parseRedirectUri, redirectToOAuthClient }
