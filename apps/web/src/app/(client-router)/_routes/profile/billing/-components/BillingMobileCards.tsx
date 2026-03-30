import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { getResourceCardAvatar } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { ActionsContainer } from 'src/components/Resources/ResourceDataCard/styled'
import { getTextContent } from 'src/utils/getTextContent'

interface BillingMobileCardsProps {
  tableData: any[]
  isLoading: boolean
  pageCount: number
  pagination: any
}

export function BillingMobileCards({
  tableData,
  isLoading,
  pageCount,
  pagination,
}: BillingMobileCardsProps) {
  const cards: ResourceDataCardProps[] = tableData.map((row) => {
    const { prefixNode, prefixBackgroundColor } = getResourceCardAvatar(
      row.name
    )

    return {
      headerLabel: 'ENVIRONMENT',
      title: getTextContent(row.name),
      prefixNode,
      prefixBackgroundColor,
      items: [
        { label: 'Used Credits', value: String(row.used_credits ?? 0) },
        { label: 'Project', value: row.project },
      ],
      viewDetailsHref: row.name.props?.to,
      actions: <ActionsContainer>{row.actions}</ActionsContainer>,
    }
  })

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
    />
  )
}
