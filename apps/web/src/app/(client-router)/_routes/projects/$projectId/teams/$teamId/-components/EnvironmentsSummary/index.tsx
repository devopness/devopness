// TODO: This component is no longer used, and to be removed in a follow-up PR
import { useMemo } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'

import { EmptyEnvironmentsPage } from './EmptyPage'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function EnvironmentsSummary() {
  const navigate = useNavigate()
  const { teamId, projectId } = useParams({
    from: '/projects/$projectId/teams/$teamId/' as any,
  })

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const useTeamEnvironmentMembership = (...args: any): any => {}

  const {
    data: teamEnvironments,
    isLoading,
    pageCount,
  } = useTeamEnvironmentMembership({
    teamId: teamId,
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ pageCount }: any) => {
        setPageCount(pageCount)
      },
    },
  })

  const tableData = useMemo(
    () =>
      teamEnvironments?.map((team: any) => {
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
          navigate({
            to: `/projects/${projectId}/teams/${teamId}/environments/${row.id}/unlink`,
          })
        }
        if (action === 'link') {
          navigate({
            to: `/projects/${projectId}/teams/${teamId}/environments/link`,
          })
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
