import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'

interface EnvironmentsMobileCardsProps {
  environments:
    | SdkModels.ArchivedEnvironmentRelation[]
    | SdkModels.EnvironmentRelation[]
  projectId: number
  isLoading?: boolean
  pageCount?: number
  pagination?: any
  /** When false, hides the "Add" card (e.g., for archived environments). Defaults to true. */
  showAddButton?: boolean
}

export function EnvironmentsMobileCards({
  environments,
  projectId,
  isLoading,
  pageCount,
  pagination,
  showAddButton = true,
}: EnvironmentsMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = environments.map((env) => {
    const name = env.name ?? 'Environment'
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(name)

    const teamsSummary = env.resource_summary?.find(
      (s) => s.resource_type_plural === 'team-memberships'
    )

    return {
      headerLabel: 'Name',
      title: name,
      prefixNode,
      prefixBackgroundColor,
      items: [
        {
          label: 'Type',
          value: <DetailsContent value={env.type_human_readable || '-'} />,
        },
        {
          label: 'Teams',
          value: teamsSummary ? (
            <DetailsContent
              isResourceUrl
              url={`/projects/${projectId}/environments/${env.id}#teams`}
              value={teamsSummary.summary.count}
            />
          ) : (
            <DetailsContent value="-" />
          ),
        },
        {
          label: 'Description',
          value: <DetailsContent value={env.description ?? '-'} />,
        },
      ],
      viewDetailsHref: `/projects/${projectId}/environments/${env.id}`,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      onAdd={
        showAddButton
          ? () =>
              navigate({
                to: '/projects/$projectId/environments/add',
                params: { projectId },
              })
          : undefined
      }
      resourceTypeHumanReadable="Environment"
    />
  )
}
