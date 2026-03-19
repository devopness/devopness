import { useMediaQuery } from '@mui/material'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { parseParams } from 'src/constants/params'
import usePagination from 'src/hooks/usePagination'
import { useEnvironments } from 'src/services/hooks/environments'
import int from 'src/utils/int'

import { EnvironmentsMobileCards } from '../-components/EnvironmentsMobileCards'

const ENVIRONMENTS_PER_PAGE = 7

const headMetadata = {
  meta: [
    {
      title: 'Archived Project Environments - Devopness',
      name: 'description',
      content: 'View your archived project environments.',
    },
  ],
}

export const Route = createFileRoute(
  '/projects/$projectId/environments/archived/'
)({
  component: RouteComponent,
  head: () => headMetadata,
  params: {
    parse: parseParams,
  },
})

function RouteComponent() {
  const { projectId } = useParams({
    from: '/projects/$projectId/environments/archived/',
  })
  const projectIdInt = int(projectId)

  const isMobile = useMediaQuery('(max-width:768px)')
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: environments,
    isLoading,
    pageCount,
  } = useEnvironments(
    isMobile && projectIdInt
      ? {
          projectId: projectIdInt,
          page: currentPage ?? 1,
          perPage: ENVIRONMENTS_PER_PAGE,
          getArchivedEnvironments: true,
          options: {
            onSuccess: (response: { pageCount?: number }) => {
              if (response?.pageCount != null) setPageCount(response.pageCount)
            },
          },
        }
      : { projectId: undefined }
  )

  if (isMobile && !!environments?.length) {
    return (
      <EnvironmentsMobileCards
        environments={environments}
        projectId={projectIdInt!}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        showAddButton={false}
      />
    )
  }

  return <ResourcesSummary resourceType="environments" />
}
