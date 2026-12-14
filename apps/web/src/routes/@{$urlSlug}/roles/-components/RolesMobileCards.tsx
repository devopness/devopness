import {
  getResourceCardAvatar,
  ResourceDataCardList,
  ViewDetailsContent,
  type ResourceDataCardListItem,
} from '@devopness/ui-react'
import { Link } from '@tanstack/react-router'
import { useNavigate } from '@tanstack/react-router'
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

  const cards: ResourceDataCardListItem[] = roles.map((role) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      role.name
    )

    return {
      itemKey: role.id,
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
      onAdd={() => navigate({ to: `/@${urlSlug}/roles/add` })}
      resourceTypeHumanReadable="Role"
    />
  )
}
