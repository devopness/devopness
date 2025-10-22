import { useMemo } from 'react'

import { LoadStarship } from '@devopness/ui-react'
import { navigate, useParams } from '@reach/router'

import { EmptyTeamMembershipsPage } from './EmptyPage'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type { RouteParams } from 'src/constants/routes'
import usePagination from 'src/hooks/usePagination'
import { useTeamMemberships } from 'src/services/hooks/teams'
import int from 'src/utils/int'

type EnvironmentTeamMembershipsPageParams = Pick<
  RouteParams,
  'environmentId' | 'projectId'
>

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function TeamMembershipsSummary() {
  const { environmentId, projectId } =
    useParams<EnvironmentTeamMembershipsPageParams>()

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: memberships,
    isLoading,
    pageCount,
  } = useTeamMemberships({
    environmentId: int(environmentId),
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }) => setPageCount(pageCount),
    },
  })

  const formattedMemberships = useMemo(
    () =>
      memberships?.map((membership) => {
        const teamName = membership.name
        const role = membership.role

        const formattedRole = (
          <NavigationLink to={`/projects/${projectId}/roles/${role?.id}`}>
            {role?.name}
          </NavigationLink>
        )

        const formattedTeam = (
          <NavigationLink to={`/projects/${projectId}/teams/${membership.id}`}>
            {teamName}
          </NavigationLink>
        )

        return {
          ...membership,
          team: formattedTeam,
          role: formattedRole,
        }
      }) ?? [],
    [
      memberships,
      projectId,
    ]
  )

  const membershipsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'team',
        header: 'Team Name',
      },
      {
        name: 'role',
        header: 'Role',
      },
    ],
    []
  )

  if (isLoading) return <LoadStarship />

  if (!memberships.length) {
    return (
      <EmptyTeamMembershipsPage
        url={`/projects/${projectId}/environments/${environmentId}/teams/link`}
        resourceType="teams"
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={formattedMemberships}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={membershipsSchema}
      navigateCallback={(action, row) => {
        if (action === 'unlink') {
          navigate(
            `/projects/${projectId}/environments/${environmentId}/teams/${row.id}/unlink`
          )
        }
        if (action === 'link') {
          navigate(
            `/projects/${projectId}/environments/${environmentId}/teams/link`
          )
        }
      }}
      actions={{
        unlink: true,
        link: true,
      }}
      resourceTypeHumanReadable="team"
    />
  )
}

export { TeamMembershipsSummary }
