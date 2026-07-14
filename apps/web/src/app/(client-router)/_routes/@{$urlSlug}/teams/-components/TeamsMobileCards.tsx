import { ViewDetailsContent } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { getTextContent } from 'src/utils/getTextContent'
import { formatDateTime } from 'src/utils/timeFormatters'

interface OrganizationTeamMobileCardsProps {
  teams: any[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
  urlSlug: string
}

export function OrganizationTeamMobileCards({
  teams,
  isLoading,
  pageCount,
  pagination,
  urlSlug,
}: OrganizationTeamMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = teams.map((team) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      team.name
    )

    return {
      headerLabel: 'NAME',
      title: getTextContent(team.name),
      prefixNode,
      prefixBackgroundColor,
      items: [
        {
          label: 'Created By',
          value: (
            <ViewDetailsContent value={team.created_by_user?.name || '-'} />
          ),
        },
        {
          label: 'Created At',
          value: <ViewDetailsContent value={formatDateTime(team.created_at)} />,
        },
      ],
      viewDetailsHref: `/@${urlSlug}/teams/${team.id}`,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      onAdd={() => navigate({ to: `/@${urlSlug}/teams/add` })}
      resourceTypeHumanReadable="Team"
    />
  )
}
