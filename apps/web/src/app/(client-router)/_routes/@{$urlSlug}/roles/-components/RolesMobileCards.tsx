import { ViewDetailsContent } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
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
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      role.name
    )

    return {
      headerLabel: 'NAME',
      title: getTextContent(role.name),
      prefixNode,
      prefixBackgroundColor,
      items: [
        {
          label: 'Description',
          value: <ViewDetailsContent value={role.description || '-'} />,
        },
        {
          label: 'Created By',
          value: (
            <ViewDetailsContent value={role.created_by_user?.name || '-'} />
          ),
        },
        {
          label: 'Created At',
          value: <ViewDetailsContent value={formatDateTime(role.created_at)} />,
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
