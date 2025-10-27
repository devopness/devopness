import { useMemo } from 'react'

import { LoadStarship } from '@devopness/ui-react'
import { navigate, useParams } from '@reach/router'

import { EmptyEnvironmentsPage } from '../EmptyPage'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type { RouteParams } from 'src/constants/routes'
import usePagination from 'src/hooks/usePagination'
import { useTeamEnvironmentMembership } from 'src/services/hooks/teams'
import int from 'src/utils/int'

type EnvironmentsSummaryPageParams = Pick<RouteParams, 'teamId' | 'projectId'>

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function EnvironmentsSummary() {
  const { teamId, projectId } = useParams<EnvironmentsSummaryPageParams>()

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: teamEnvironments,
    isLoading,
    pageCount,
  } = useTeamEnvironmentMembership({
    teamId: int(teamId),
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const tableData = useMemo(
    () =>
      teamEnvironments?.map((team) => {
        const formattedName = (
          <NavigationLink
            to={`/projects/${projectId}/environments/${team.environment?.id}`}
          >
            {team.environment?.name}
          </NavigationLink>
        )

        const formattedRole = (
          <NavigationLink to={`/projects/${projectId}/roles/${team.role?.id}`}>
            {team.role?.name}
          </NavigationLink>
        )

        return {
          id: team.environment?.id,
          name: formattedName,
          role: formattedRole,
        }
      }),
    [
      teamEnvironments,
      projectId,
    ]
  )

  const environmentsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
      },
      {
        name: 'role',
        header: 'Role',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!teamEnvironments?.length) {
    return (
      <EmptyEnvironmentsPage
        url={`/projects/${projectId}/teams/${teamId}/environments/link`}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData || []}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={environmentsSchema}
      navigateCallback={(action, row) => {
        if (action === 'unlink') {
          navigate(
            `/projects/${projectId}/teams/${teamId}/environments/${row.id}/unlink`
          )
        }
        if (action === 'link') {
          navigate(`/projects/${projectId}/teams/${teamId}/environments/link`)
        }
      }}
      actions={{
        unlink: true,
        link: true,
      }}
      resourceTypeHumanReadable="environment"
    />
  )
}

export { EnvironmentsSummary }
