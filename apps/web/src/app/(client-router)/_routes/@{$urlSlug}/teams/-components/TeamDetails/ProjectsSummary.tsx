import { useMemo } from 'react'
import NavigationLink from '@components/NavigationLink'
import { ResourceSummaryTable } from '@components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from '@components/ResourceSummaryTable/types'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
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
          id: membership.project?.id,
          project: formattedProject,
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
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!memberships.length) {
    return (
      <ProjectsEmptySummary
        url={`/@${urlSlug}/teams/${teamId}/projects/link`}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={projectsSchema}
      navigateCallback={(action, row) => {
        const projectId = Number(row.id)

        if (action === 'link') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/projects/link`,
          })
        }

        if (action === 'unlink') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/projects/${projectId}/unlink`,
          })
        }
      }}
      actions={{
        link: true,
        unlink: true,
      }}
      resourceTypeHumanReadable="project"
    />
  )
}

export { TeamDetailsProjectsSummary }
