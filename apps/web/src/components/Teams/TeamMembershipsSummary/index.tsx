import { useMemo } from 'react'
import NavigationLink from '@components/NavigationLink'
import { ResourceSummaryTable } from '@components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from '@components/ResourceSummaryTable/types'
import { useMediaQuery } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'
import usePagination from 'src/hooks/usePagination'
import useProject from 'src/services/hooks/project'
import {
  useEnvironmentTeamMemberships,
  useProjectTeamMemberships,
} from 'src/services/hooks/teams'

import {
  EnvironmentMembershipsEmptySummary,
  ProjectMembershipsEmptySummary,
} from './EmptySummary'
import { TeamMembershipsMobileCards } from './TeamMembershipsMobileCards'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

interface TeamMembershipsSummaryProps {
  scope: 'project' | 'environment'
  projectId: number
  environmentId?: number
}

function TeamMembershipsSummary({
  scope,
  projectId,
  environmentId,
}: TeamMembershipsSummaryProps) {
  const navigate = useNavigate()
  const isMobile = useMediaQuery('(max-width:768px)')

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const { data: project, isLoading: isProjectLoading } = useProject(projectId)

  const projectMemberships = useProjectTeamMemberships({
    projectId: scope == 'project' ? projectId : undefined,
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => setPageCount(pageCount),
    },
  })

  const environmentMemberships = useEnvironmentTeamMemberships({
    environmentId: scope === 'environment' ? environmentId : undefined,
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => setPageCount(pageCount),
    },
  })

  const {
    data: memberships,
    isLoading,
    pageCount,
  } = scope === 'project' ? projectMemberships : environmentMemberships

  // Wait for the project too so links never use an unresolved organization slug.
  const isSummaryLoading = isLoading || isProjectLoading

  const formattedMemberships = useMemo(
    () =>
      memberships?.map((membership) => {
        const formattedRole = (
          <NavigationLink
            to={`/@${project?.organization?.url_slug}/roles/${membership.role?.id}`}
          >
            {membership.role?.name}
          </NavigationLink>
        )

        const formattedTeam = (
          <NavigationLink
            to={`/@${project?.organization?.url_slug}/teams/${membership.team?.id}`}
          >
            {membership.team?.name}
          </NavigationLink>
        )

        const formattedScope = membership.environment
          ? 'Environment'
          : 'Project'

        const formattedEnvironment = (
          <NavigationLink
            to={`/projects/${membership.project?.id}/environments/${membership.environment?.id}`}
          >
            {membership.environment?.name}
          </NavigationLink>
        )

        return {
          ...membership,
          id: membership.team?.id,
          team: formattedTeam,
          role: formattedRole,
          scope: formattedScope,
          environment: membership.environment ? formattedEnvironment : null,
          environmentId: membership.environment?.id,
        }
      }) ?? [],
    [memberships, project?.organization?.url_slug]
  )

  const membershipsSchema: TableSchemaColumn[] = useMemo(() => {
    if (scope === 'project') {
      return [
        {
          name: 'team',
          header: 'Team',
        },
        {
          name: 'role',
          header: 'Role',
        },
        {
          name: 'scope',
          header: 'Scope',
        },
        {
          name: 'environment',
          header: 'Environment',
        },
      ]
    }

    return [
      {
        name: 'team',
        header: 'Team',
      },
      {
        name: 'role',
        header: 'Role',
      },
    ]
  }, [scope])

  if (!isSummaryLoading && !memberships.length) {
    switch (scope) {
      case 'project':
        return (
          <ProjectMembershipsEmptySummary
            url={`/projects/${projectId}/teams/link`}
          />
        )

      case 'environment':
        return (
          <EnvironmentMembershipsEmptySummary
            url={`/projects/${projectId}/environments/${environmentId}/teams/link`}
          />
        )
    }
  }

  if (isMobile) {
    return (
      <TeamMembershipsMobileCards
        memberships={memberships}
        scope={scope}
        projectId={projectId}
        environmentId={environmentId}
        orgUrlSlug={project?.organization?.url_slug}
        isLoading={isSummaryLoading}
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={formattedMemberships}
      isLoading={isSummaryLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={membershipsSchema}
      navigateCallback={(action, row) => {
        const teamId = Number(row.id)

        const rowScope = (row.scope?.toLowerCase() ?? scope) as
          | 'project'
          | 'environment'

        const rowEnvironmentId = Number(row.environmentId)

        switch (rowScope) {
          case 'project':
            if (action === 'link') {
              navigate({
                to: '/projects/$projectId/teams/link',
                params: { projectId },
              })
            }

            if (action === 'unlink') {
              navigate({
                to: '/projects/$projectId/teams/$teamId/unlink',
                params: { projectId, teamId },
              })
            }
            break

          case 'environment':
            if (action === 'link') {
              navigate({
                to: '/projects/$projectId/environments/$environmentId/teams/link',
                params: {
                  projectId,
                  environmentId: environmentId ?? rowEnvironmentId,
                },
              })
            }

            if (action === 'unlink') {
              navigate({
                to: '/projects/$projectId/environments/$environmentId/teams/$teamId/unlink',
                params: {
                  projectId,
                  environmentId: rowEnvironmentId,
                  teamId,
                },
              })
            }
            break
        }
      }}
      actions={{
        link: true,
        unlink: true,
      }}
      resourceTypeHumanReadable="team"
    />
  )
}

export { TeamMembershipsSummary }
