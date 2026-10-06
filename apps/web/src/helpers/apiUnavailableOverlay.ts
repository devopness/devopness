import {
  getErrorCode,
  getErrorMessage,
  getHttpStatus,
} from './isApiUnavailableError'

/**
 * Overlay modes for the shared service-unavailable screen.
 *
 * Motivation: one overlay should block every private route, but the badge
 * must not say "Maintenance / STATUS #503" when the API simply refused the
 * connection. The kind drives copy only; behavior (sticky overlay, Retry)
 * stays the same.
 *
 * - maintenance: the API answered HTTP 503
 * - unreachable: connection refused, timeout, 502, 504, or no HTTP status
 * - offline: the browser itself has no network
 */
type ApiUnavailableKind = 'maintenance' | 'unreachable' | 'offline'

interface ApiUnavailableOverlayDetail {
  /** Which overlay copy set to show */
  kind: ApiUnavailableKind
  /** HTTP status when the API answered with a gateway/maintenance code */
  httpStatus?: number
  /** Axios/browser error code such as ERR_CONNECTION_REFUSED */
  code?: string
  /** Short message for collapsed technical details */
  detailMessage?: string
}

interface ApiUnavailableOverlayCopy {
  badge: string
  statusCode: string
  status: string
  footer: string
  checkingLabel: string
  stillDownNextAction: string
  idleNextAction: string
  showPlayfulTips: boolean
  seriousTip?: string
  retryDisabledWhenOffline: boolean
}

interface GetOverlayDetailOptions {
  /**
   * Injected in tests. Defaults to `navigator.onLine === false` in the browser.
   */
  isBrowserOffline?: boolean
}

/**
 * Map a failed request onto overlay copy. Call this only after
 * `isApiUnavailableError` is true.
 *
 * Rules: a real 503 is maintenance even if the laptop later goes offline.
 * A 502/504 is unreachable, not maintenance. No HTTP status plus offline
 * is the offline screen.
 */
function getApiUnavailableOverlayDetail(
  error: unknown,
  {
    isBrowserOffline = typeof navigator !== 'undefined' &&
      navigator.onLine === false,
  }: GetOverlayDetailOptions = {}
): ApiUnavailableOverlayDetail {
  const httpStatus = getHttpStatus(error)
  const code = getErrorCode(error)
  const detailMessage = getErrorMessage(error) || undefined

  if (httpStatus === 503) {
    return {
      kind: 'maintenance',
      httpStatus,
      code,
      detailMessage,
    }
  }

  if (httpStatus === 502 || httpStatus === 504) {
    return {
      kind: 'unreachable',
      httpStatus,
      code,
      detailMessage,
    }
  }

  if (isBrowserOffline) {
    return {
      kind: 'offline',
      code,
      detailMessage: detailMessage ?? 'Browser is offline',
    }
  }

  return {
    kind: 'unreachable',
    httpStatus: httpStatus === 0 ? undefined : httpStatus,
    code,
    detailMessage,
  }
}

/**
 * User-facing strings for the overlay. Keep the layout; swap these only.
 */
function getApiUnavailableOverlayCopy(
  detail: ApiUnavailableOverlayDetail
): ApiUnavailableOverlayCopy {
  if (detail.kind === 'maintenance') {
    return {
      badge: 'Maintenance Mode',
      statusCode: '#503',
      status:
        'The API is in maintenance. Your data is safe; try again in a few minutes.',
      footer: "we're recharging. be back soon ⚡",
      checkingLabel: 'Recharging… ⚡',
      stillDownNextAction:
        'Still in maintenance. Retry again in a few minutes.',
      idleNextAction: 'Ready to check again? Click RETRY or reload the page.',
      showPlayfulTips: true,
      retryDisabledWhenOffline: false,
    }
  }

  if (detail.kind === 'offline') {
    return {
      badge: "You're offline",
      statusCode: 'OFFLINE',
      status: 'Your browser is offline. Reconnect to the internet, then retry.',
      footer: 'waiting for a network connection',
      checkingLabel: 'Checking…',
      stillDownNextAction: 'Still offline. Reconnect, then retry.',
      idleNextAction: 'Reconnect to the internet, then retry.',
      showPlayfulTips: false,
      seriousTip:
        'If this lasts more than a few minutes, check Discord or GitHub.',
      retryDisabledWhenOffline: true,
    }
  }

  const statusCode =
    detail.httpStatus === 502
      ? '#502'
      : detail.httpStatus === 504
        ? '#504'
        : 'UNREACHABLE'

  return {
    badge: 'Service unavailable',
    statusCode,
    status:
      'We cannot reach the Devopness API right now. This is not a problem with your account.',
    footer: "we'll restore the connection as soon as the API answers",
    checkingLabel: 'Checking…',
    stillDownNextAction: 'Still unreachable. Retry again in a few minutes.',
    idleNextAction: 'Ready to check again? Click RETRY or reload the page.',
    showPlayfulTips: false,
    seriousTip:
      'If this lasts more than a few minutes, check Discord or GitHub.',
    retryDisabledWhenOffline: false,
  }
}

/**
 * One-line summary for the collapsed technical details. No stack traces.
 */
function getApiUnavailableTechnicalSummary(
  detail: ApiUnavailableOverlayDetail
): string {
  if (detail.httpStatus === 503) {
    return 'HTTP 503 Service Unavailable'
  }
  if (detail.httpStatus === 502) {
    return 'HTTP 502 Bad Gateway'
  }
  if (detail.httpStatus === 504) {
    return 'HTTP 504 Gateway Timeout'
  }
  if (detail.kind === 'offline') {
    return 'Browser is offline'
  }

  const code = detail.code
  if (code === 'ERR_CONNECTION_REFUSED' || code === 'ECONNREFUSED') {
    return 'Connection refused'
  }
  if (code === 'ETIMEDOUT' || code === 'ECONNABORTED') {
    return 'Request timed out'
  }

  const message = (detail.detailMessage ?? '').toLowerCase()
  if (message.includes('failed to fetch')) {
    return 'Failed to fetch the API'
  }
  if (code === 'ERR_NETWORK' || message.includes('network error')) {
    return 'Network error'
  }

  return code || detail.detailMessage || 'API unreachable'
}

export type { ApiUnavailableKind, ApiUnavailableOverlayDetail }
export {
  getApiUnavailableOverlayCopy,
  getApiUnavailableOverlayDetail,
  getApiUnavailableTechnicalSummary,
}
