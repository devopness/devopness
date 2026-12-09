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

function isPathActiveOrDescendant(pathname: string, path: string) {
  const normalized = normalizePath(pathname)
  return normalized === path || normalized.startsWith(`${path}/`)
}

function isExactPath(pathname: string, path: string) {
  return normalizePath(pathname) === path
}

export function isHomeNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  return isExactPath(pathname, `/@${urlSlug}`)
}

export function isOrgSettingsNavActive(
  pathname: string,
  urlSlug: string | undefined
): boolean {
  if (!urlSlug) return false

  return isPathActiveOrDescendant(pathname, `/@${urlSlug}/edit`)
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

export function isProjectHomeNavActive(
  pathname: string,
  projectId: string | undefined
): boolean {
  if (!projectId) return false

  return isExactPath(pathname, `/projects/${projectId}`)
}

export function isProjectEnvironmentsNavActive(
  pathname: string,
  projectId: string | undefined
): boolean {
  if (!projectId) return false

  return isExactPath(pathname, `/projects/${projectId}/environments`)
}

export function isProjectSettingsNavActive(
  pathname: string,
  projectId: string | undefined
): boolean {
  if (!projectId) return false

  return isExactPath(pathname, `/projects/${projectId}/edit`)
}

export function isEnvironmentHomeNavActive(
  pathname: string,
  projectId: string | undefined,
  environmentId: string | undefined
): boolean {
  if (!projectId || !environmentId) return false

  return isExactPath(
    pathname,
    `/projects/${projectId}/environments/${environmentId}`
  )
}

export function isEnvironmentApplicationsNavActive(
  pathname: string,
  projectId: string | undefined,
  environmentId: string | undefined
): boolean {
  if (!projectId || !environmentId) return false

  return isPathActiveOrDescendant(
    pathname,
    `/projects/${projectId}/environments/${environmentId}/applications`
  )
}

export function isEnvironmentServersNavActive(
  pathname: string,
  projectId: string | undefined,
  environmentId: string | undefined
): boolean {
  if (!projectId || !environmentId) return false

  return isPathActiveOrDescendant(
    pathname,
    `/projects/${projectId}/environments/${environmentId}/servers`
  )
}

export function isEnvironmentSettingsNavActive(
  pathname: string,
  projectId: string | undefined,
  environmentId: string | undefined
): boolean {
  if (!projectId || !environmentId) return false

  return isExactPath(
    pathname,
    `/projects/${projectId}/environments/${environmentId}/edit`
  )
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
