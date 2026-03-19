import { SdkModels } from '@devopness/sdk-js'
import { Button, getColor } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'
import { getMiniCardBackground } from 'src/helpers/theme'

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
    const nameHash = teamName
      .split('')
      .reduce((sum, char) => sum + char.charCodeAt(0), 0)

    const items: ResourceDataCardProps['items'] = [
      {
        label: 'Role',
        value: (
          <DetailsContent
            isResourceUrl
            url={`/@${orgUrlSlug}/roles/${membership.role?.id}`}
            value={membership.role?.name ?? '-'}
          />
        ),
      },
      {
        label: 'Scope',
        value: (
          <DetailsContent
            value={!!membership.environment ? 'Environment' : 'Project'}
          />
        ),
      },
      {
        label: 'Environment',
        value: !!membership.environment ? (
          <DetailsContent
            isResourceUrl
            url={`/projects/${membership.project?.id}/environments/${membership.environment?.id}`}
            value={membership.environment?.name ?? '-'}
          />
        ) : (
          <DetailsContent value="-" />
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
      title: teamName,
      headerLabel: 'Team',
      prefixNode: teamName.charAt(0).toUpperCase(),
      prefixBackgroundColor: getMiniCardBackground(nameHash),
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
