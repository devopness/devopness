/**
 * Resolves organization url slug for sidebar context: explicit /@{slug} route
 * segment first, then organization nested on the loaded project (from route
 * params or a parent resource such as action.project).
 */
function resolveOrganizationUrlSlug({
  urlSlugFromRoute,
  projectOrganizationUrlSlug,
}: {
  urlSlugFromRoute?: string
  projectOrganizationUrlSlug?: string
}) {
  return urlSlugFromRoute ?? projectOrganizationUrlSlug
}

export { resolveOrganizationUrlSlug }
