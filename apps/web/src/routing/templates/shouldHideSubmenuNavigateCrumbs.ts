/**
 * Hides redundant submenu navigate labels when the sidebar already establishes
 * page context (e.g. org home). List pages keep "All projects" / "All credentials"
 * visible on desktop so the submenu row stays actionable.
 */
type SubcrumbLike = {
  list: unknown[]
}

function shouldHideSubmenuNavigateCrumbs(
  pathname: string,
  isDesktop: boolean,
  breadcrumbCount: number,
  subcrumbs: SubcrumbLike[]
) {
  if (!isDesktop) return false

  if (/^\/@[^/]+\/?$/.test(pathname)) {
    return true
  }

  if (
    breadcrumbCount > 0 &&
    subcrumbs.length === 1 &&
    subcrumbs[0].list.length === 0 &&
    /^\/projects\/[0-9]+\/?$/.test(pathname)
  ) {
    return true
  }

  return false
}

export default shouldHideSubmenuNavigateCrumbs
