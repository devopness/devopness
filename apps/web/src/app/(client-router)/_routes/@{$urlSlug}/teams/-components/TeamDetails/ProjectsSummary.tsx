import { useMemo } from 'react'
import NavigationLink from '@components/NavigationLink'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useTeamMemberships } from 'src/services/hooks/teams'

import { ProjectsEmptySummary } from './EmptySummary'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

interface TeamDetailsProjectsSummaryProps {
  urlSlug: string
  teamId: number
}

function TeamDetailsProjectsSummary({
  urlSlug,
  teamId,
}: TeamDetailsProjectsSummaryProps) {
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
    filterBy: 'project',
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
        const detailsPageUrl = `/projects/${membership.project?.id}`

        const formattedProject = (
          <NavigationLink to={detailsPageUrl}>
            {membership.project?.name}
          </NavigationLink>
        )

        const formattedRole = (
          <NavigationLink to={`/@${urlSlug}/roles/${membership.role?.id}`}>
            {membership.role?.name}
          </NavigationLink>
        )

        return {
          id: membership.project?.id,
          project: formattedProject,
          namePlain: membership.project?.name,
          cardHeaderLabel: 'Project',
          detailsPageUrl,
          role: formattedRole,
        }
      }),
    [
      urlSlug,
      memberships,
    ]
  )

  const projectsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'project',
        header: 'Project',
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

  const addProjectUrl = `/@${urlSlug}/teams/${teamId}/projects/link`

  if (!memberships.length) {
    return <ProjectsEmptySummary url={addProjectUrl} />
  }

  return (
    <ResourcesSummary
      data={tableData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={projectsSchema}
      primaryActionType="link"
      onLink={() => navigate({ to: addProjectUrl })}
      navigateCallback={(action, row) => {
        if (action === 'link') return navigate({ to: addProjectUrl })

        const projectId = Number(row.id)

        if (action === 'unlink') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/projects/${projectId}/unlink`,
          })
        }
      }}
      actions={{
        unlink: true,
        customActions: [
          {
            name: 'link',
            label: 'Link Project',
            icon: 'link',
            inHeader: true,
          },
        ],
      }}
      resourceTypeHumanReadable="project"
    />
  )
}

export { TeamDetailsProjectsSummary }
