/**
 * Active-state rules for organization sidebar nav items (Home, Projects, …).
 * Extracted from SidebarNav so matching logic is unit-testable and stays
 * aligned with route depth (e.g. Projects highlighted inside /projects/{id}/…).
 */
function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname
}

export function isPathActiveOrDescendant(pathname: string, path: string) {
  const normalized = normalizePath(pathname)
  return normalized === path || normalized.startsWith(`${path}/`)
}

export function isExactPath(pathname: string, path: string) {
  return normalizePath(pathname) === path
}
