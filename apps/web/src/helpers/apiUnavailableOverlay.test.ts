import {
  getApiUnavailableOverlayCopy,
  getApiUnavailableOverlayDetail,
  getApiUnavailableTechnicalSummary,
} from './apiUnavailableOverlay'

/**
 * Overlay copy must follow the real failure. A refused connection is not
 * maintenance and must not display STATUS #503.
 */
describe('getApiUnavailableOverlayDetail', () => {
  it('treats HTTP 503 as maintenance', () => {
    expect(getApiUnavailableOverlayDetail({ status: 503 })).toEqual({
      kind: 'maintenance',
      httpStatus: 503,
      code: undefined,
      detailMessage: undefined,
    })
  })

  it('treats HTTP 502 and 504 as unreachable, not maintenance', () => {
    expect(getApiUnavailableOverlayDetail({ status: 502 }).kind).toBe(
      'unreachable'
    )
    expect(getApiUnavailableOverlayDetail({ status: 504 }).httpStatus).toBe(504)
  })

  it('treats connection refused as unreachable', () => {
    expect(
      getApiUnavailableOverlayDetail({
        code: 'ERR_CONNECTION_REFUSED',
        message: 'Network Error',
      })
    ).toMatchObject({
      kind: 'unreachable',
      code: 'ERR_CONNECTION_REFUSED',
    })
  })

  /**
   * A 503 response means the API answered, so we still show maintenance even
   * if the laptop later reports offline.
   */
  it('keeps HTTP 503 as maintenance when the browser is offline', () => {
    expect(
      getApiUnavailableOverlayDetail(
        { status: 503 },
        { isBrowserOffline: true }
      ).kind
    ).toBe('maintenance')
  })

  it('treats a network failure as offline when the browser is offline', () => {
    expect(
      getApiUnavailableOverlayDetail(
        { code: 'ERR_NETWORK' },
        { isBrowserOffline: true }
      ).kind
    ).toBe('offline')
  })
})

describe('getApiUnavailableOverlayCopy', () => {
  it('uses maintenance wording only for HTTP 503', () => {
    const copy = getApiUnavailableOverlayCopy({ kind: 'maintenance' })

    expect(copy.badge).toBe('Maintenance Mode')
    expect(copy.statusCode).toBe('#503')
    expect(copy.showPlayfulTips).toBe(true)
  })

  it('does not claim maintenance for an unreachable API', () => {
    const copy = getApiUnavailableOverlayCopy({
      kind: 'unreachable',
      code: 'ERR_CONNECTION_REFUSED',
    })

    expect(copy.badge).toBe('Service unavailable')
    expect(copy.statusCode).toBe('UNREACHABLE')
    expect(copy.showPlayfulTips).toBe(false)
  })

  it('shows the HTTP code for 502 and 504', () => {
    expect(
      getApiUnavailableOverlayCopy({ kind: 'unreachable', httpStatus: 502 })
        .statusCode
    ).toBe('#502')
    expect(
      getApiUnavailableOverlayCopy({ kind: 'unreachable', httpStatus: 504 })
        .statusCode
    ).toBe('#504')
  })
})

describe('getApiUnavailableTechnicalSummary', () => {
  it('summarizes connection refused without a stack trace', () => {
    expect(
      getApiUnavailableTechnicalSummary({
        kind: 'unreachable',
        code: 'ERR_CONNECTION_REFUSED',
      })
    ).toBe('Connection refused')
  })
})
