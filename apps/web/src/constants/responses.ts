/**
 * Maps Devopness API responses to HTTP Status codes
 *
 * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses | API Docs - Responses}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTTP/Status | MDN Web Docs - HTTP response status codes}
 */
const DEVOPNESS_API_RESPONSES = {
  /**
   * Usage limit has been reached. Ask project owner to increase project's credits
   *
   * Devopness returns HTTP status code 402 Payment Required
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/402 | 402 Payment Required }
   */
  ERROR_SUBSCRIPTION_PLAN_LIMIT_REACHED: 402,
} as const

export { DEVOPNESS_API_RESPONSES }
