import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { DetailsContent } from 'src/components/ViewDetails'
import { getMiniCardBackground } from 'src/helpers/theme'
import { getTextContent } from 'src/utils/getTextContent'
import { formatDateTime } from 'src/utils/timeFormatters'

interface OrganizationRoleMobileCardsProps {
  roles: any[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
  urlSlug: string
}

export function OrganizationRoleMobileCards({
  roles,
  isLoading,
  pageCount,
  pagination,
  urlSlug,
}: OrganizationRoleMobileCardsProps) {
  const navigate = useNavigate()

  const cards: ResourceDataCardProps[] = roles.map((role) => {
    const titleText = getTextContent(role.name)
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
          label: 'Description',
          value: <DetailsContent value={role.description || '-'} />,
        },
        {
          label: 'Created By',
          value: <DetailsContent value={role.created_by_user?.name || '-'} />,
        },
        {
          label: 'Created At',
          value: <DetailsContent value={formatDateTime(role.created_at)} />,
        },
      ],
      viewDetailsHref: `/@${urlSlug}/roles/${role.id}`,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      paddingTop="40px"
      onAdd={() => navigate({ to: `/@${urlSlug}/roles/add` })}
      resourceTypeHumanReadable="Role"
    />
  )
}
