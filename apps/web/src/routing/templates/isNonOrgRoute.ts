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

const ORGANIZATIONS_ROUTE_PATTERN = /^\/organizations(\/|$)/

/** Paths where org slug or project/action id allows inferring sidebar context. */
const ORG_CONTEXT_INFERABLE_ROUTE_PATTERNS = [
  /^\/@[^/]+/,
  /^\/projects\/\d+/,
  /^\/actions\/\d+/,
] as const

function isNonOrgRoute(pathname: string) {
  return NON_ORG_ROUTE_PATTERNS.some((pattern) => pattern.test(pathname))
}

function isOrganizationsRoute(pathname: string) {
  return ORGANIZATIONS_ROUTE_PATTERN.test(pathname)
}

function canInferOrgContextFromPath(pathname: string) {
  return ORG_CONTEXT_INFERABLE_ROUTE_PATTERNS.some((pattern) =>
    pattern.test(pathname)
  )
}

type ShouldShowOrgSidebarOptions = {
  pathname: string
  hasOrganizationContext: boolean
  isResolvingOrgContext: boolean
  /**
   * Platform outage overlay. Same chrome as /profile/billing: brand only,
   * no org switcher stuck loading against a dead API.
   */
  isApiUnavailable?: boolean
}

/**
 * Org sidebar is shown only when there is org context to display, while it is
 * being resolved on inferrable routes, or on /organizations (org picker).
 * Unknown paths (404) and removed routes hide the sidebar.
 */
function shouldShowOrgSidebar({
  pathname,
  hasOrganizationContext,
  isResolvingOrgContext,
  isApiUnavailable = false,
}: ShouldShowOrgSidebarOptions) {
  if (isApiUnavailable) return false
  if (isNonOrgRoute(pathname)) return false
  if (isOrganizationsRoute(pathname)) return true
  if (hasOrganizationContext) return true
  if (canInferOrgContextFromPath(pathname) && isResolvingOrgContext) return true

  return false
}

export default isNonOrgRoute
export {
  canInferOrgContextFromPath,
  isNonOrgRoute,
  isOrganizationsRoute,
  shouldShowOrgSidebar,
}
export type { ShouldShowOrgSidebarOptions }
