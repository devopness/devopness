import {
  isApiUnavailable,
  markApiAvailable,
  markApiUnavailable,
} from './apiAvailability'

/**
 * The flag is process-wide, so tests must prove set/clear without leaking.
 */
describe('apiAvailability', () => {
  beforeEach(() => {
    markApiAvailable()
  })

  it('starts available and can be marked unavailable', () => {
    expect(isApiUnavailable()).toBe(false)
    markApiUnavailable()
    expect(isApiUnavailable()).toBe(true)
  })

  /**
   * Recovery must clear the flag; otherwise SWR would stay paused after reload
   * in the same JS runtime (tests, and the overlay retry path before reload).
   */
  it('can be marked available again after an outage', () => {
    markApiUnavailable()
    markApiAvailable()
    expect(isApiUnavailable()).toBe(false)
  })
})
