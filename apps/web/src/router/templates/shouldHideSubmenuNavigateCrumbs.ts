type SubcrumbLike = {
  list: unknown[]
}

/**
 * Hides redundant submenu navigate labels when the sidebar already
 * establishes page context. List pages (All projects, All credentials, …)
 * stay visible on desktop so the submenu row remains actionable.
 */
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
