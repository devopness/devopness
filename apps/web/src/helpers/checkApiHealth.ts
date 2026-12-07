/**
 * Probe whether the Devopness API is answering again.
 *
 * Motivation: Retry and background polling used to treat *any* thrown fetch as
 * "service restored" (`catch { return true }`). ERR_CONNECTION_REFUSED then
 * reloaded the SPA onto empty route content. A refused connection is the
 * strongest "still down" signal we get, so the catch path must return false.
 *
 * Rules:
 * - HTTP 503 → still down (maintenance)
 * - Any other HTTP response → available (the API process is answering)
 * - Network error, timeout, or abort → still down
 */

const DEVOPNESS_API_URL =
  import.meta.env.VITE_DEVOPNESS_URL_API ?? 'https://dev-api.devopness.com'

const API_HEALTH_CHECK_URL = `${DEVOPNESS_API_URL.replace(/\/$/, '')}/static/resource-types`

/** How often the overlay re-checks while it is visible. */
const API_HEALTH_POLL_INTERVAL_MS = 30_000

const DEFAULT_HEALTH_CHECK_TIMEOUT_MS = 1_500

interface CheckApiHealthOptions {
  /** Abort the probe if the API does not answer in time. */
  timeoutMs?: number
  /** Injected in tests so we do not hit the real network. */
  fetchImpl?: typeof fetch
}

/**
 * Return true only when the API is reachable enough to restore the app.
 */
async function checkApiHealth({
  timeoutMs = DEFAULT_HEALTH_CHECK_TIMEOUT_MS,
  fetchImpl = fetch,
}: CheckApiHealthOptions = {}): Promise<boolean> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetchImpl(API_HEALTH_CHECK_URL, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    })

    // 503 is explicit maintenance. Any other status means the process is up;
    // the app should reload and let normal SWR/error banners take over.
    return response.status !== 503
  } catch {
    // Connection refused, DNS failure, timeout, and abort all mean "still down".
    return false
  } finally {
    clearTimeout(timeout)
  }
}

export { API_HEALTH_CHECK_URL, API_HEALTH_POLL_INTERVAL_MS, checkApiHealth }
