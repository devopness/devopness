import { useMemo } from 'react'
import NavigationLink from '@components/NavigationLink'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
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
        const detailsPageUrl = `/projects/${membership.project?.id}/environments/${membership.environment?.id}`

        const formattedEnvironment = (
          <NavigationLink to={detailsPageUrl}>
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
          namePlain: membership.environment?.name,
          cardHeaderLabel: 'Environment',
          detailsPageUrl,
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
        label: 'Project',
      },
      {
        name: 'role',
        header: 'Role',
        label: 'Role',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  const addEnvironmentUrl = `/@${urlSlug}/teams/${teamId}/environments/link`

  if (!memberships.length) {
    return <EnvironmentsEmptySummary url={addEnvironmentUrl} />
  }

  return (
    <ResourcesSummary
      data={tableData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={environmentsSchema}
      primaryActionType="link"
      onLink={() => navigate({ to: addEnvironmentUrl })}
      navigateCallback={(action, row) => {
        if (action === 'link') return navigate({ to: addEnvironmentUrl })

        const environmentId = row.id

        if (action === 'unlink') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/environments/${environmentId}/unlink`,
          })
        }
      }}
      actions={{
        unlink: true,
        customActions: [
          {
            name: 'link',
            label: 'Link Environment',
            icon: 'link',
            inHeader: true,
          },
        ],
      }}
      resourceTypeHumanReadable="environment"
    />
  )
}

export { TeamDetailsEnvironmentsSummary }
