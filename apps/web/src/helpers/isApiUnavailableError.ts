/**
 * Classify errors that mean "the Devopness API cannot serve this app right now".
 *
 * Motivation: private routes all share SWR + PrivatePage. List pages treat a
 * failed fetch as `data ?? []`, so a refused connection looks like "you have
 * no organizations / invitations / tokens". HTTP 503 already had a global
 * overlay; connection errors (ERR_CONNECTION_REFUSED) never have a status, so
 * they slipped through. This helper is the single rule for both SWR reads and
 * mutations, so we do not add `isError` handling to every route.
 *
 * Treat as unavailable:
 * - HTTP 502 / 503 / 504 (gateway / maintenance)
 * - HTTP status 0 (XHR/Axios network failure)
 * - Axios/browser network codes and messages (connection refused, timeout, DNS)
 *
 * Never treat as unavailable:
 * - 401 / 402 / 403 / 404 / 409 / 422 (auth, billing, permissions, missing, validation)
 * - App-level errors such as a missing Clerk token
 */

const GATEWAY_UNAVAILABLE_STATUSES = new Set([502, 503, 504])

const NETWORK_ERROR_CODES = new Set([
  'ERR_NETWORK',
  'ERR_CONNECTION_REFUSED',
  'ERR_INTERNET_DISCONNECTED',
  'ECONNREFUSED',
  'ECONNABORTED',
  'ETIMEDOUT',
  'ENOTFOUND',
  'EAI_AGAIN',
])

/**
 * Pull a numeric HTTP status off SDK, Axios, or fetch-shaped errors.
 *
 * Status 0 is returned by some XHR/Axios network failures and must not be
 * confused with "no status field".
 */
function getHttpStatus(error: unknown): number | undefined {
  if (!error || typeof error !== 'object') {
    return undefined
  }

  const candidate = error as {
    status?: unknown
    response?: { status?: unknown }
  }

  const rawStatus = candidate.status ?? candidate.response?.status
  if (typeof rawStatus !== 'number' || !Number.isFinite(rawStatus)) {
    return undefined
  }

  return rawStatus
}

function getErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== 'object') {
    return undefined
  }

  const code = (error as { code?: unknown }).code
  return typeof code === 'string' ? code : undefined
}

function getErrorMessage(error: unknown): string {
  if (!error || typeof error !== 'object') {
    return typeof error === 'string' ? error : ''
  }

  const message = (error as { message?: unknown }).message
  return typeof message === 'string' ? message : ''
}

/**
 * True when the request never reached a usable API response.
 *
 * Use this at the SWR/mutate choke points, not inside individual routes.
 */
function isApiUnavailableError(error: unknown): boolean {
  if (!error) {
    return false
  }

  const status = getHttpStatus(error)
  if (status !== undefined) {
    if (GATEWAY_UNAVAILABLE_STATUSES.has(status) || status === 0) {
      return true
    }

    // A real HTTP status means the API process answered. Leave 4xx/500 to the
    // existing per-status banners and toasts.
    return false
  }

  const code = getErrorCode(error)
  if (code && NETWORK_ERROR_CODES.has(code)) {
    return true
  }

  const message = getErrorMessage(error).toLowerCase()
  return (
    message.includes('network error') ||
    message.includes('failed to fetch') ||
    message.includes('err_connection_refused') ||
    message.includes('load failed')
  )
}

/**
 * Decide whether SWR should schedule another attempt after a failed fetch.
 *
 * Motivation: the previous global retry (3 attempts for anything except 401/404)
 * kept hitting a dead host from every mounted hook (lists, breadcrumbs, user).
 * That delayed the overlay and filled the console with ERR_CONNECTION_REFUSED.
 *
 * Rules:
 * - Unreachable API → do not retry; the overlay Retry/health check recovers
 * - 404 → do not retry; the resource is missing
 * - 401 → one retry, so a token refresh can land
 * - Other errors → up to 3 retries
 */
function shouldRetryAfterApiError(error: unknown, retryCount: number): boolean {
  if (isApiUnavailableError(error)) {
    return false
  }

  const status = getHttpStatus(error)
  if (status === 404) {
    return false
  }

  if (status === 401) {
    return retryCount < 1
  }

  return retryCount < 3
}

export {
  getErrorCode,
  getErrorMessage,
  getHttpStatus,
  isApiUnavailableError,
  shouldRetryAfterApiError,
}
