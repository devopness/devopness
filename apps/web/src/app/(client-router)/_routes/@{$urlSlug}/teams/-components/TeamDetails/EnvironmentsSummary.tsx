import { useMemo } from 'react'
import NavigationLink from '@components/NavigationLink'
import { ResourceSummaryTable } from '@components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from '@components/ResourceSummaryTable/types'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import usePagination from 'src/hooks/usePagination'
import { useTeamMemberships } from 'src/services/hooks/teams'

import { EnvironmentsEmptySummary } from './EmptySummary'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

interface TeamDetailsEnvironmentsSummaryProps {
  urlSlug: string
  teamId: number
}

function TeamDetailsEnvironmentsSummary({
  urlSlug,
  teamId,
}: TeamDetailsEnvironmentsSummaryProps) {
  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: memberships,
    isLoading,
    pageCount,
  } = useTeamMemberships({
    teamId: teamId,
    filterBy: 'environment',
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const tableData = useMemo(
    () =>
      memberships.map((membership) => {
        const formattedEnvironment = (
          <NavigationLink
            to={`/projects/${membership.project?.id}/environments/${membership.environment?.id}`}
          >
            {membership.environment?.name}
          </NavigationLink>
        )

        const formattedProject = (
          <NavigationLink to={`/projects/${membership.project?.id}`}>
            {membership.project?.name}
          </NavigationLink>
        )

        const formattedRole = (
          <NavigationLink to={`/@${urlSlug}/roles/${membership.role?.id}`}>
            {membership.role?.name}
          </NavigationLink>
        )

        return {
          id: membership.environment?.id,
          projectId: membership.project?.id,
          environment: formattedEnvironment,
          project: formattedProject,
          role: formattedRole,
        }
      }),
    [
      urlSlug,
      memberships,
    ]
  )

  const environmentsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'environment',
        header: 'Environment',
      },
      {
        name: 'project',
        header: 'Project',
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

  if (!memberships.length) {
    return (
      <EnvironmentsEmptySummary
        url={`/@${urlSlug}/teams/${teamId}/environments/link`}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={environmentsSchema}
      navigateCallback={(action, row) => {
        const environmentId = row.id

        if (action === 'link') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/environments/link`,
          })
        }

        if (action === 'unlink') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/environments/${environmentId}/unlink`,
          })
        }
      }}
      actions={{
        link: true,
        unlink: true,
      }}
      resourceTypeHumanReadable="environment"
    />
  )
}

export { TeamDetailsEnvironmentsSummary }
