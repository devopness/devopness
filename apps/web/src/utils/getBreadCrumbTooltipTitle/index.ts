/**
 * Generates intelligent tooltip text for breadcrumb items based on their position
 * and the current route context.
 *
 * Breadcrumb hierarchy:
 * - Organization-scoped routes: Index 1 is Organization/User and Index 2 is
 *   Project or a resource list.
 *
 * - Project-scoped routes: Index 1 is Project and Index 2 is Environment.
 * - The remaining indexes describe resource lists or resource details.
 *
 * Special cases:
 * - /actions/$actionId: Org > Project > Environment > Resource
 *
 * @param label - The breadcrumb label text
 * @param index - The breadcrumb position (1-based)
 * @param pathname - The current URL pathname
 * @returns Contextual tooltip text describing where the breadcrumb leads
 *
 * @example
 * // On /@org/teams route
 * getBreadCrumbTooltipTitle('My Org', 1, '/@org/teams') // => 'Organization: My Org'
 * getBreadCrumbTooltipTitle('Teams', 2, '/@org/teams')  // => 'All Teams'
 *
 * @example
 * // On /actions/123 route
 * getBreadCrumbTooltipTitle('My Org', 1, '/actions/123')     // => 'Organization: My Org'
 * getBreadCrumbTooltipTitle('Project', 2, '/actions/123')    // => 'Project: Project'
 * getBreadCrumbTooltipTitle('Production', 3, '/actions/123') // => 'Environment: Production'
 * getBreadCrumbTooltipTitle('Credentials', 4, '/actions/123') // => 'All Credentials'
 */
function getBreadCrumbTooltipTitle(
  label: string,
  index: number,
  pathname: string = window.location.pathname
): string {
  /**
   * Outage chrome is not an org/user/project crumb. Prefixing it as
   * "Organization: Service unavailable" would imply the org itself is down.
   */
  if (label === 'Service unavailable') {
    return label
  }

  // Path matchers
  const isActionRoute = pathname.match(/^\/actions\/\d+/)
  const isBillingRoute = pathname.match('/billing')
  const isEnvironmentRoute = pathname.match(/\/environments\/\d+/)
  const isProfileRoute = pathname.startsWith('/profile')
  const isProjectRoute = pathname.match(/\/projects\/\d+/)

  // First breadcrumb
  if (index === 1) {
    if (['organizations', 'projects'].includes(label.toLowerCase())) {
      return `All ${label}`
    }

    if (isProfileRoute) return label ? `User: ${label}` : 'User'
    if (isProjectRoute) return `Project: ${label}`

    return `Organization: ${label}`
  }

  // Second breadcrumb
  if (index === 2) {
    if (isBillingRoute) return 'Billing'
    if (isProjectRoute && isEnvironmentRoute) {
      return `Environment: ${label}`
    }
    if (isActionRoute) return `Project: ${label}`

    return `All ${label}`
  }

  // Third breadcrumb
  if (index === 3) {
    if (isActionRoute) return `Environment: ${label}`

    return `All ${label}`
  }

  // Fourth+ breadcrumb
  return `All ${label}`
}

export default getBreadCrumbTooltipTitle
