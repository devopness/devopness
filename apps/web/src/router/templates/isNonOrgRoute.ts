/**
 * Routes with no organization in the URL and no org context for the sidebar.
 * Hide org switcher/nav; keep top-bar brand (same layout as /profile/*).
 *
 * Sidebar stays visible on routes that resolve org another way:
 * - /organizations — switcher intentionally unselected
 * - /actions/{id} — org from action project
 * - /projects/{id}/… — org from project
 */
const NON_ORG_ROUTE_PATTERNS = [
  /^\/profile(\/|$)/,
  /^\/oauth\/authorize(\/|$)/,
  /^\/team-invitations\/[^/]+\/(accept|reject)(\/|$)/,
] as const

function isNonOrgRoute(pathname: string) {
  return NON_ORG_ROUTE_PATTERNS.some((pattern) => pattern.test(pathname))
}

export default isNonOrgRoute
