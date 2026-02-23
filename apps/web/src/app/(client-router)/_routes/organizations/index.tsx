import { createFileRoute, useNavigate } from '@tanstack/react-router'
import LoadStarship from 'src/app/_components/LoadStarship'
import CardGrid from 'src/components/CardGrid'
import usePagination from 'src/hooks/usePagination'
import { useAuth } from 'src/services/clerk/auth'
import { useOrganizations } from 'src/services/hooks/organizations'

/**
 * Organizations grid page size: 4 columns x 2 rows = 8 total cards
 * 7 organization cards + 1 "Create Organization" card = 8 total
 */
const ORGANIZATIONS_PER_PAGE = 7

const headMetadata = {
  meta: [
    {
      title: 'Organizations - Devopness',
      name: 'description',
      content: 'Manage your organizations on Devopness.',
    },
  ],
}

export const Route = createFileRoute('/organizations/')({
  component: RouteComponent,
  head: () => headMetadata,
})

function RouteComponent() {
  const { isLoaded: isAuthInitialized } = useAuth()

  const navigate = useNavigate({
    from: '/organizations/',
  })

  const { pagination, currentPage, setPageCount } = usePagination({
    useTanStackRouter: true,
    tanStackNavigate: navigate as any,
  })

  const {
    data: organizations,
    isLoading: isLoadingOrganizations,
    pageCount,
  } = useOrganizations({
    page: currentPage ?? 1,
    perPage: ORGANIZATIONS_PER_PAGE,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  if (!isAuthInitialized || isLoadingOrganizations) {
    return <LoadStarship />
  }

  const formattedOrganizations = organizations.map((organization) => ({
    name: organization.name,
    owner: organization.owner?.name,
    createdAt: organization.created_at,
    onClick: () => navigate({ to: `@${organization.url_slug}` }),
    useDynamicColor: true,
  }))

  return (
    <CardGrid
      resources={formattedOrganizations}
      resourceType="Organization"
      onCreateResource={() => navigate({ to: '/organizations/add' })}
      pageCount={pageCount}
      pagination={pagination}
    />
  )
}
