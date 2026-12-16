import { parseRedirectUri } from 'src/utils/oauthRedirectUri'

const COMPLETION_STORAGE_KEY = 'oauth:authorize:completion'

type OAuthCompletion = {
  clientName: string
  redirectUri: string
}

// The confirmation route is an in-app navigation, so a full or blocked
// sessionStorage must not prevent the client from receiving the result.
let inMemoryCompletion: OAuthCompletion | null = null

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

// Storage and memory are both untrusted inputs, so revalidate before navigation.
function normalizeCompletion(value: OAuthCompletion): OAuthCompletion | null {
  const redirectUri = parseRedirectUri(value.redirectUri)

  if (!redirectUri) {
    return null
  }

  return { clientName: value.clientName, redirectUri }
}

/**
 * Keeps the authorization code out of the confirmation URL by storing the
 * redirect URI for the in-app navigation to the confirmation screen.
 */
function saveCompletion(completion: OAuthCompletion): void {
  inMemoryCompletion = normalizeCompletion(completion)

  if (!inMemoryCompletion) {
    return
  }

  try {
    sessionStorage.setItem(
      COMPLETION_STORAGE_KEY,
      JSON.stringify(inMemoryCompletion)
    )
  } catch {
    // The in-memory copy is enough for this navigation.
  }
}

function readCompletion(): OAuthCompletion | null {
  if (inMemoryCompletion) {
    return inMemoryCompletion
  }

  try {
    const raw = sessionStorage.getItem(COMPLETION_STORAGE_KEY)

    if (!raw) {
      return null
    }

    const parsed: unknown = JSON.parse(raw)

    if (!isCompletion(parsed)) {
      clearCompletion()
      return null
    }

    const completion = normalizeCompletion(parsed)

    if (!completion) {
      clearCompletion()
      return null
    }

    inMemoryCompletion = completion
    return completion
  } catch {
    clearCompletion()
    return null
  }
}

function clearCompletion(): void {
  inMemoryCompletion = null

  try {
    sessionStorage.removeItem(COMPLETION_STORAGE_KEY)
  } catch {
    // The in-memory copy is already cleared; storage cleanup is best-effort.
  }
}

export { clearCompletion, readCompletion, saveCompletion }

export type { OAuthCompletion }
