import { LoadStarship } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ResourceViewToolbar } from 'src/app/_components/ResourceViewSwitcher'
import CardGrid from 'src/components/CardGrid'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import usePagination from 'src/hooks/usePagination'
import { useResourceViewMode } from 'src/hooks/useResourceViewMode'
import { useAuth } from 'src/services/clerk/auth'
import { useOrganizations } from 'src/services/hooks/organizations'

import { OrganizationMobileCards } from './-components/OrganizationsMobileCards'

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
  const { view, setView } = useResourceViewMode({
    defaultView: 'grid',
    storageKey: 'organizations:view-mode',
  })
  const { isLoaded: isAuthInitialized } = useAuth()

  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination()

  const isGridView = view === 'grid'
  const isMobile = useMediaQuery('(max-width:600px)')

  const {
    data: organizations,
    isLoading: isLoadingOrganizations,
    pageCount,
  } = useOrganizations(
    isGridView || isMobile
      ? {
          page: currentPage ?? 1,
          perPage: ORGANIZATIONS_PER_PAGE,
          options: {
            onSuccess: ({ pageCount }) => {
              setPageCount(pageCount)
            },
          },
        }
      : ({ shouldFetch: false } as const)
  )

  if (
    !isAuthInitialized ||
    ((isGridView || isMobile) && isLoadingOrganizations)
  ) {
    return <LoadStarship />
  }

  if (isMobile) {
    return (
      <OrganizationMobileCards
        organizations={organizations}
        isLoading={isLoadingOrganizations}
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  const formattedOrganizations = organizations.map((organization) => ({
    name: organization.name,
    owner: organization.owner?.name,
    createdAt: organization.created_at,
    onClick: () =>
      navigate({
        to: '/@{$urlSlug}',
        params: { urlSlug: organization.url_slug },
      }),
    useDynamicColor: true,
  }))

  return (
    <>
      <ResourceViewToolbar
        mode={view}
        onChange={setView}
      />

      {isGridView ? (
        <CardGrid
          resources={formattedOrganizations}
          resourceType="Organization"
          onCreateResource={() => navigate({ to: '/organizations/add' })}
          pageCount={pageCount}
          pagination={pagination}
        />
      ) : (
        <ResourcesSummary
          resourceType="organizations"
          perPage={ORGANIZATIONS_PER_PAGE}
          useDynamicColor
        />
      )}
    </>
  )
}
