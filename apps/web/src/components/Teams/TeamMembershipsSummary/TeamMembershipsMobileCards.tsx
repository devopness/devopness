import { SdkModels } from '@devopness/sdk-js'
import { Button, getColor, ViewDetailsContent } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'

interface TeamMembershipsMobileCardsProps {
  memberships: SdkModels.TeamMembershipRelation[]
  scope: 'project' | 'environment'
  projectId: number
  environmentId?: number
  orgUrlSlug?: string
  isLoading?: boolean
  pageCount?: number
  pagination?: any
}

export function TeamMembershipsMobileCards({
  memberships,
  scope,
  projectId,
  environmentId,
  orgUrlSlug,
  isLoading,
  pageCount,
  pagination,
}: TeamMembershipsMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = memberships.map((membership) => {
    const teamName = membership.team?.name ?? 'Team'
    const { prefixNode, prefixBackgroundColor } =
      getResourceCardAvatar(teamName)

    const items: ResourceDataCardProps['items'] = [
      {
        label: 'Role',
        value: (
          <ViewDetailsContent
            navigationComponent={NavigationLink}
            isResourceUrl
            url={`/@${orgUrlSlug}/roles/${membership.role?.id}`}
            value={membership.role?.name ?? '-'}
          />
        ),
      },
      {
        label: 'Scope',
        value: (
          <ViewDetailsContent
            value={!!membership.environment ? 'Environment' : 'Project'}
          />
        ),
      },
      {
        label: 'Environment',
        value: !!membership.environment ? (
          <ViewDetailsContent
            navigationComponent={NavigationLink}
            isResourceUrl
            url={`/projects/${membership.project?.id}/environments/${membership.environment?.id}`}
            value={membership.environment?.name ?? '-'}
          />
        ) : (
          <ViewDetailsContent value="-" />
        ),
      },
    ]

    const membershipScope = membership.environment ? 'environment' : 'project'
    const teamId = membership.team?.id
    const rowEnvironmentId = membership.environment?.id

    const unlinkHref =
      membershipScope === 'environment'
        ? `/projects/${membership.project?.id}/environments/${rowEnvironmentId}/teams/${teamId}/unlink`
        : `/projects/${projectId}/teams/${teamId}/unlink`

    return {
      headerLabel: 'Team',
      title: teamName,
      prefixNode,
      prefixBackgroundColor,
      items,
      viewDetailsHref: `/@${orgUrlSlug}/teams/${teamId}`,
      actions: (
        <Button
          icon="unlink"
          typeSize="medium"
          backgroundColor={getColor('red.500')}
          borderColor={getColor('red.500')}
          onClick={() => navigate({ to: unlinkHref })}
        >
          Unlink
        </Button>
      ),
    }
  })

  const linkHref =
    scope === 'project'
      ? `/projects/${projectId}/teams/link`
      : `/projects/${projectId}/environments/${environmentId}/teams/link`

  return (
    <ResourceDataCardList
      cards={cards}
      paddingTop="40px"
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      onLink={() => navigate({ to: linkHref })}
      resourceTypeHumanReadable="Team"
    />
  )
}
