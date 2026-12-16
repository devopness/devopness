/**
 * OAuth 2.1 section 7.12.2 leaves the trust decision for redirect URIs to the
 * authorization server, and section 8.4.3 allows private-use schemes for native
 * clients. Blocking script-capable schemes keeps that decision safe without
 * rejecting the loopback and custom callbacks MCP clients rely on.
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
