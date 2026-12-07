/**
 * Process-wide flag: the Devopness API is currently unreachable.
 *
 * Motivation: SWR v2 recreates fetches whenever SWRConfig identity changes, so
 * we must not put "API is down" into React state that flows through
 * SWRConfigProvider. A module flag lets `isPaused` and the overlay share one
 * source of truth without remounting every hook.
 *
 * Rules:
 * - Set this when a request proves the API is unreachable (network / 502-504)
 * - Read it from SWR `isPaused` so layout hooks stop retrying a dead host
 * - Clear it only after a health check succeeds (then reload)
 */
let apiUnavailable = false

/**
 * True while the global overlay should own the private-page body.
 */
function isApiUnavailable() {
  return apiUnavailable
}

/**
 * Mark the API down so SWR pauses and the overlay can stay up across routes.
 */
function markApiUnavailable() {
  apiUnavailable = true
}

/**
 * Mark the API reachable again. Call this only after a health check succeeds.
 */
function markApiAvailable() {
  apiUnavailable = false
}

export { isApiUnavailable, markApiAvailable, markApiUnavailable }
