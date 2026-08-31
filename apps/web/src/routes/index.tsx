import { createFileRoute, Navigate } from '@tanstack/react-router'
import {
  useOrganization,
  useOrganizations,
} from 'src/services/hooks/organizations'
import { useAuth } from 'src/services/clerk/auth'
import { LoadStarship } from '@devopness/ui-react'

const LANDING_PAGE_LOGGED_IN_USER = import.meta.env
  .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

export const Route = createFileRoute('/')({
  component: RootRedirect,
})

function RootRedirect() {
  const { isLoaded, isLogged } = useAuth()
  const { data: organizations, isLoading: isLoadingOrganizations } =
    useOrganizations({
      page: 1,
      perPage: 1,
      shouldFetch: isLoaded && isLogged,
    })
  const firstOrganizationSlug = organizations[0]?.url_slug

  // prefetch first organization if available so data can show up instantly on /org-slug page
  // this will prevent having to show extra loading animation or blank ui on /org-slug page
  const { isLoading: isLoadingFirstOrganization } = useOrganization({
    organizationId: firstOrganizationSlug,
  })

  if (isLoadingOrganizations || isLoadingFirstOrganization) {
    return <LoadStarship />
  }

  // Business rule: if the user has no organizations yet, keep them on the
  // logged-in landing page.
  const targetRoute = firstOrganizationSlug
    ? `/@${firstOrganizationSlug}`
    : LANDING_PAGE_LOGGED_IN_USER

  return (
    <Navigate
      to={targetRoute}
      replace
    />
  )
}
