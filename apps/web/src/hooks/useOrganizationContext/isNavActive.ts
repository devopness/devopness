function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname
}

export function isHomeNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  const normalized = normalizePath(pathname)
  const orgRoot = `/@${urlSlug}`

  return normalized === orgRoot
}

export function isProjectsNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  if (pathname.startsWith(`/@${urlSlug}/projects`)) return true

  if (pathname.startsWith('/projects/')) return true

  return false
}

export function isCredentialsNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  return pathname.startsWith(`/@${urlSlug}/credentials`)
}

export function isTeamsNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  return pathname.startsWith(`/@${urlSlug}/teams`)
}

export function isRolesNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  return pathname.startsWith(`/@${urlSlug}/roles`)
}
