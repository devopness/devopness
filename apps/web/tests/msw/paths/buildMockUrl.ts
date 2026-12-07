import { BASE_URL } from 'src/services/devopness/api'

/**
 * Safely constructs a mock URL by joining the API BASE_URL with the endpoint.
 *
 * This utility is required because `path.join` (Node.js native module) uses filesystem
 * path normalization rules instead of URL/URI rules. As stated in the official Node.js
 * documentation, "the path.join() method joins all given path segments together...
 * then normalizes the resulting path."
 *
 * In Unix (POSIX) environments, this normalization collapses multiple consecutive
 * forward slashes into a single one, which strips the `//` protocol separator.
 *
 * Official documentation evidence:
 * @see https://nodejs.org/api/path.html#pathjoinpaths
 * @see https://nodejs.org/api/path.html#pathnormalizepath
 *
 * Example of failure:
 * `path.join('https://api.devopness.com', 'static/resource-types')`
 * results in `https:/api.devopness.com/static/resource-types` (stripping the protocol's double slash).
 *
 * This caused MSW (Mock Service Worker) to fail matching intercepted request URLs,
 * resulting in flaky tests or false-positives receiving real data instead of mocks.
 *
 * @evidence
 * - Identified/Replicated in: `src/services/hooks/static/resourceType/index.test.ts`
 * - Failed remote action: https://app.devopness.com/actions/196489
 *
 * @param endpoint The path of the endpoint (e.g. "static/resource-types")
 * @returns The fully constructed URL.
 */
export const buildMockUrl = (endpoint: string) => {
  return `${BASE_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`
}
