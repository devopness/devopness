import { SdkModels } from '@devopness/sdk-js'
import {
  Button,
  getColor,
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link, useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'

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

  const cards: ResourceDataCardListItem[] = memberships.map((membership) => {
    const teamName = membership.team?.name ?? 'Team'
    const { prefixNode, prefixBackgroundColor } =
      getResourceCardAvatar(teamName)

    const items: ResourceDataCardListItem['items'] = [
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
    const teamKey =
      teamId ??
      `${membershipScope}-${membership.role?.id ?? membership.role?.name ?? teamName}`

    const unlinkHref =
      membershipScope === 'environment'
        ? `/projects/${membership.project?.id}/environments/${rowEnvironmentId}/teams/${teamId}/unlink`
        : `/projects/${projectId}/teams/${teamId}/unlink`

    return {
      itemKey: teamKey,
      headerLabel: 'Team',
      title: teamName,
      prefixNode,
      prefixBackgroundColor,
      items,
      viewDetailsHref: `/@${orgUrlSlug}/teams/${teamKey}`,
      viewDetailsLinkAs: Link,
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
