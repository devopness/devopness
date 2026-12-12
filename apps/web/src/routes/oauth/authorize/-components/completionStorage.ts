import { parseRedirectUri } from 'src/utils/oauthRedirectUri'

const COMPLETION_STORAGE_KEY = 'oauth:authorize:completion'

type OAuthCompletion = {
  clientName: string
  redirectUri: string
}

function isCompletion(value: unknown): value is OAuthCompletion {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const candidate = value as Partial<OAuthCompletion>

  return (
    typeof candidate.clientName === 'string' &&
    typeof candidate.redirectUri === 'string'
  )
}

/**
 * The authorization code is part of the redirect URI, so the confirmation
 * screen reads it from session storage instead of exposing it in its URL.
 */
function saveCompletion(completion: OAuthCompletion): void {
  sessionStorage.setItem(COMPLETION_STORAGE_KEY, JSON.stringify(completion))
}

function readCompletion(): OAuthCompletion | null {
  const raw = sessionStorage.getItem(COMPLETION_STORAGE_KEY)

  if (!raw) {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(raw)

    if (!isCompletion(parsed)) {
      clearCompletion()
      return null
    }

    const redirectUri = parseRedirectUri(parsed.redirectUri)

    if (!redirectUri) {
      clearCompletion()
      return null
    }

    return { clientName: parsed.clientName, redirectUri }
  } catch {
    clearCompletion()
    return null
  }
}

function clearCompletion(): void {
  sessionStorage.removeItem(COMPLETION_STORAGE_KEY)
}

export { clearCompletion, readCompletion, saveCompletion }

export type { OAuthCompletion }
