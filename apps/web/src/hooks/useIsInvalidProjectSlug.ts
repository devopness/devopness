import { useParams } from '@tanstack/react-router'
import { getResourceTypePluralFromUrl } from 'src/helpers/resourceType'
import { useProjects } from 'src/services/hooks/projects'

/**
 * Detects when the user is accessing a slugged project route (e.g. `/@ownerSlug/projects`)
 * and the API returns an empty project list for that slug.
 *
 * Why this exists:
 * - A user may manually edit the URL and try to access a project list under another user's slug.
 * - In this case, the API correctly returns an empty array (because the user is not the owner or a member).
 * - However, without additional handling, the UI might render an empty state or misleading content
 * (e.g. "Add project" button being enabled).
 *
 * What this hook does:
 * - Checks whether the current route contains a slug (prefixed with `/@...`).
 * - Fetches the projects for the given slug (only when applicable).
 * - Returns `true` when the route is slugged *and* the fetched list is empty.
 *
 * Usage:
 * - Can be used to trigger permission messages, redirect logic, or show `NotFound` banners.
 */
function useIsInvalidProjectSlug() {
  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)

  const hasSlugPrefix = /^\/@[^/]+/.test(location.pathname)

  const params = useParams({ strict: false }) as { ownerSlug?: string }

  const ownerSlug = params.ownerSlug?.replace(/^@/, '')

  const {
    data: projects,
    isLoading: isProjectsLoading,
    isError: isProjectsError,
  } = useProjects({
    ownerSlug,
    shouldFetch: hasSlugPrefix && resourceTypePlural === 'projects',
    options: {
      revalidateOnFocus: true,
    },
  })

  const isError = isProjectsError
  const isLoading = isProjectsLoading
  const isInvalidProjectSlug =
    projects && hasSlugPrefix && projects.length === 0

  return {
    data: isInvalidProjectSlug,
    isLoading,
    isError,
  }
}

export { useIsInvalidProjectSlug }
