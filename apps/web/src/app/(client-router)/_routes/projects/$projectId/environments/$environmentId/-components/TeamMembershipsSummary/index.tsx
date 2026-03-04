// TODO: This component is no longer used, and to be removed in a follow-up PR
import { useMemo } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useTeamMemberships } from 'src/services/hooks/teams'

import { EmptyTeamMembershipsPage } from './EmptyPage'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function TeamMembershipsSummary() {
  const navigate = useNavigate()
  const { environmentId, projectId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/',
  })

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: memberships,
    isLoading,
    pageCount,
  } = useTeamMemberships({
    environmentId: environmentId,
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }: any) => setPageCount(pageCount),
    },
  } as any)

  const formattedMemberships = useMemo(
    () =>
      memberships?.map((membership: any) => {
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
          navigate({
            to: '/projects/$projectId/environments/$environmentId/teams/$teamId/unlink',
            params: { projectId, environmentId, teamId: Number(row.id) },
          })
        }
        if (action === 'link') {
          navigate({
            to: '/projects/$projectId/environments/$environmentId/teams/link',
            params: { projectId, environmentId },
          })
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
