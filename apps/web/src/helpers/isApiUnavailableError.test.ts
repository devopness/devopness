import {
  isApiUnavailableError,
  shouldRetryAfterApiError,
} from './isApiUnavailableError'

/**
 * These tests lock the global outage rules so route pages keep failing open
 * into empty lists only for real empty API responses, not for a dead host.
 */
describe('isApiUnavailableError', () => {
  /**
   * Gateway / maintenance responses must open the same overlay as a refused
   * connection. 502/504 otherwise became toasts while the page still rendered.
   */
  it.each([502, 503, 504])('treats HTTP %s as an unavailable API', (status) => {
    expect(isApiUnavailableError({ status })).toBe(true)
  })

  /**
   * Axios/XHR often uses status 0 when no HTTP response was received.
   */
  it('treats HTTP status 0 as an unavailable API', () => {
    expect(isApiUnavailableError({ status: 0 })).toBe(true)
  })

  /**
   * ERR_CONNECTION_REFUSED is the case users hit when dev-api is down locally.
   * There is no HTTP status, only a browser/Axios network failure.
   */
  it('treats connection-refused and Axios network failures as unavailable', () => {
    expect(
      isApiUnavailableError({
        code: 'ERR_CONNECTION_REFUSED',
        message: 'Failed to connect',
      })
    ).toBe(true)
    expect(
      isApiUnavailableError({
        code: 'ERR_NETWORK',
        message: 'Network Error',
      })
    ).toBe(true)
    expect(isApiUnavailableError(new TypeError('Failed to fetch'))).toBe(true)
  })

  /**
   * Auth, billing, permission, and missing-resource errors have their own
   * banners. Classifying them as outages would hide valid page content.
   */
  it.each([401, 402, 403, 404, 409, 422, 500])(
    'does not treat HTTP %s as an unavailable API',
    (status) => {
      expect(isApiUnavailableError({ status, message: 'nope' })).toBe(false)
    }
  )

  /**
   * Clerk token failures are app errors, not API downtime.
   */
  it('does not treat a missing auth token as an unavailable API', () => {
    expect(
      isApiUnavailableError(new Error('No authentication token available.'))
    ).toBe(false)
  })

  it('does not treat empty values as unavailable', () => {
    expect(isApiUnavailableError(undefined)).toBe(false)
    expect(isApiUnavailableError(null)).toBe(false)
  })
})

describe('shouldRetryAfterApiError', () => {
  /**
   * Retrying a refused connection only repeats the failed GET on every hook.
   */
  it('does not retry an unavailable API', () => {
    expect(
      shouldRetryAfterApiError({ code: 'ERR_CONNECTION_REFUSED' }, 0)
    ).toBe(false)
    expect(shouldRetryAfterApiError({ status: 503 }, 0)).toBe(false)
  })

  it('does not retry 404 responses', () => {
    expect(shouldRetryAfterApiError({ status: 404 }, 0)).toBe(false)
  })

  it('allows a single retry after 401 so token refresh can land', () => {
    expect(shouldRetryAfterApiError({ status: 401 }, 0)).toBe(true)
    expect(shouldRetryAfterApiError({ status: 401 }, 1)).toBe(false)
  })

  it('retries other errors up to three times', () => {
    expect(shouldRetryAfterApiError({ status: 500 }, 2)).toBe(true)
    expect(shouldRetryAfterApiError({ status: 500 }, 3)).toBe(false)
  })
})
