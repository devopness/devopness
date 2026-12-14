import {
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link, useNavigate } from '@tanstack/react-router'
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

  const cards: ResourceDataCardListItem[] = teams.map((team) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      team.name
    )

    return {
      itemKey: team.id,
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
      viewDetailsLinkAs: Link,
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
