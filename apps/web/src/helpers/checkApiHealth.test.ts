import { API_HEALTH_CHECK_URL, checkApiHealth } from './checkApiHealth'

/**
 * Health-check rules must stay independent of the overlay UI so Retry and the
 * background poll cannot regress back to "network error means restored".
 */
describe('checkApiHealth', () => {
  it('treats a non-503 HTTP response as restored', async () => {
    const fetchImpl = jest.fn().mockResolvedValue({ status: 200 })

    await expect(checkApiHealth({ fetchImpl })).resolves.toBe(true)
    expect(fetchImpl).toHaveBeenCalledWith(
      API_HEALTH_CHECK_URL,
      expect.objectContaining({ method: 'GET' })
    )
  })

  /**
   * The API may be up but still in maintenance. Do not reload into empty pages.
   */
  it('treats HTTP 503 as still down', async () => {
    const fetchImpl = jest.fn().mockResolvedValue({ status: 503 })

    await expect(checkApiHealth({ fetchImpl })).resolves.toBe(false)
  })

  /**
   * This is the production bug: fetch throws on ERR_CONNECTION_REFUSED.
   * Returning true here would reload the SPA and show route chrome again.
   */
  it('treats connection failures as still down', async () => {
    const fetchImpl = jest
      .fn()
      .mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(checkApiHealth({ fetchImpl })).resolves.toBe(false)
  })
})
