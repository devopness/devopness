import { LoadStarship } from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { createFileRoute, useNavigate, useParams } from '@tanstack/react-router'
import { ResourceViewToolbar } from 'src/app/_components/ResourceViewSwitcher'
import CardGrid from 'src/components/CardGrid'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import usePagination from 'src/hooks/usePagination'
import { useResourceViewMode } from 'src/hooks/useResourceViewMode'
import { useEnvironments } from 'src/services/hooks/environments'
import int from 'src/utils/int'

import { EnvironmentsMobileCards } from './-components/EnvironmentsMobileCards'

const ENVIRONMENTS_PER_PAGE = 7

const headMetadata = {
  meta: [
    {
      title: 'Project Environments - Devopness',
      name: 'description',
      content: 'View your project environments.',
    },
  ],
}

export const Route = createFileRoute('/projects/$projectId/environments/')({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { projectId } = useParams({
    from: '/projects/$projectId/environments/',
  })
  const projectIdInt = int(projectId)

  const { view, setView } = useResourceViewMode({
    defaultView: 'list',
    storageKey: 'environments:view-mode',
  })
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const isMobile = useMediaQuery('(max-width:768px)')

  const isGridView = view === 'grid'

  const {
    data: environments,
    isLoading: isLoadingEnvironments,
    pageCount,
  } = useEnvironments(
    (isGridView || isMobile) && projectIdInt
      ? {
          projectId: projectIdInt,
          page: currentPage ?? 1,
          perPage: ENVIRONMENTS_PER_PAGE,
          options: {
            onSuccess: (response: { pageCount?: number }) => {
              if (response?.pageCount != null) setPageCount(response.pageCount)
            },
          },
        }
      : { projectId: undefined }
  )

  const formattedEnvironments = (environments ?? []).map(
    (env: {
      id: number
      name?: string
      created_at?: string
      created_by_user?: { name?: string }
    }) => ({
      name: env.name ?? 'Environment',
      owner: env.created_by_user?.name ?? undefined,
      createdAt: env.created_at,
      onClick: () =>
        navigate({
          to: '/projects/$projectId/environments/$environmentId',
          params: { projectId: projectIdInt!, environmentId: env.id },
        }),
      useDynamicColor: true,
    })
  )

  if (projectIdInt && (isGridView || isMobile) && isLoadingEnvironments) {
    return <LoadStarship />
  }

  const handleCreateResource = () => {
    navigate({
      to: '/projects/$projectId/environments/add',
      params: { projectId: projectIdInt! },
    })
  }

  if (isMobile) {
    return (
      <EnvironmentsMobileCards
        environments={environments}
        projectId={projectIdInt!}
        isLoading={isLoadingEnvironments}
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  return (
    <>
      <ResourceViewToolbar
        mode={view}
        onChange={setView}
      />

      {isGridView ? (
        <CardGrid
          resources={formattedEnvironments}
          resourceType="Environment"
          onCreateResource={handleCreateResource}
          pageCount={pageCount}
          pagination={pagination}
        />
      ) : (
        <ResourcesSummary
          resourceType="environments"
          projectId={projectId}
          perPage={ENVIRONMENTS_PER_PAGE}
          useDynamicColor
        />
      )}
    </>
  )
}
