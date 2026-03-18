import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'
import { getMiniCardBackground } from 'src/helpers/theme'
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
    const titleText = getTextContent(team.name)
    const nameHash = titleText
      .split('')
      .reduce((sum: number, char: string) => sum + char.charCodeAt(0), 0)

    return {
      title: titleText,
      headerLabel: 'NAME',
      prefixNode: titleText.charAt(0).toUpperCase(),
      prefixBackgroundColor: getMiniCardBackground(nameHash),
      items: [
        {
          label: 'Created By',
          value: <DetailsContent value={team.created_by_user?.name || '-'} />,
        },
        {
          label: 'Created At',
          value: <DetailsContent value={formatDateTime(team.created_at)} />,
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
