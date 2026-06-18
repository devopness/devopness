/** Account-level pages with no organization context (billing, tokens, invitations, …). */
const USER_SCOPED_ROUTE_PATTERN = /^\/profile(\/|$)/

function isUserScopedRoute(pathname: string) {
  return USER_SCOPED_ROUTE_PATTERN.test(pathname)
}

export default isUserScopedRoute
