import React from 'react'
import type { PaginationProps } from '@devopness/ui-react'
import { EmptyData, Pagination } from '@devopness/ui-react'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'

import ResourceDataCardAdd from './AddCard'
import { ResourceDataCard, ResourceDataCardProps } from './index'
import ResourceDataCardLink from './LinkCard'
import ResourceDataCardLoading from './Loading'
import { CardsContainer } from './styled'

export interface ResourceDataCardListProps extends Pick<
  ResourceSummaryTableProps,
  'isLoading' | 'emptyTableImage' | 'emptyTableMessage'
> {
  cards: ResourceDataCardProps[]
  paddingTop?: string
  paddingLeft?: string
  paddingRight?: string
  header?: React.ReactNode
  description?: React.ReactNode
  onAdd?: () => void
  disabledAdd?: boolean
  disabledAddTooltip?: string
  /** When set, renders a "Link {resource}" card (with link icon) instead of the "Add" card */
  onLink?: () => void
  primaryActionType?: string
  pageCount?: number | null
  pagination?: PaginationProps
  resourceTypeHumanReadable?: string
}

const ResourceDataCardList: React.FC<ResourceDataCardListProps> = ({
  cards,
  isLoading,
  pageCount,
  pagination,
  emptyTableImage,
  emptyTableMessage,
  paddingTop,
  paddingLeft,
  paddingRight,
  header,
  description,
  onAdd,
  disabledAdd,
  disabledAddTooltip,
  onLink,
  primaryActionType,
  resourceTypeHumanReadable,
}) => {
  if (isLoading) {
    return <ResourceDataCardLoading paddingTop={paddingTop} />
  }

  const showEmptyState = cards.length === 0 && !onAdd && !onLink

  if (showEmptyState) {
    return (
      <div
        style={{
          padding: '0 16px',
          boxSizing: 'border-box',
          width: '100%',
          paddingTop,
        }}
      >
        <EmptyData
          image={emptyTableImage}
          message={emptyTableMessage || ''}
        />
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {(header || description) && (
        <div style={{ padding: '0 16px', marginTop: '16px' }}>
          {header && (
            <div style={{ fontSize: '18px', fontWeight: 600 }}>{header}</div>
          )}
          {description && (
            <div style={{ fontSize: '14px', color: '#666' }}>{description}</div>
          )}
        </div>
      )}
      <CardsContainer
        $paddingLeft={paddingLeft}
        $paddingRight={paddingRight}
        style={{ paddingTop }}
      >
        {onLink && (
          <ResourceDataCardLink
            resourceType={resourceTypeHumanReadable || 'Resource'}
            onClick={onLink}
          />
        )}
        {onAdd && (
          <ResourceDataCardAdd
            actionType={primaryActionType || 'add'}
            resourceType={resourceTypeHumanReadable || 'Resource'}
            onClick={onAdd}
            disabled={disabledAdd}
            disabledTooltip={disabledAddTooltip}
          />
        )}
        {cards.map((cardProps, index) => (
          <ResourceDataCard
            key={
              cardProps?.viewDetailsHref ??
              `${cardProps.title}-${index}-expandable-data-card`
            }
            {...cardProps}
          />
        ))}
        {pageCount && pageCount > 1 && pagination && (
          <div style={{ marginTop: '16px' }}>
            <Pagination {...pagination} />
          </div>
        )}
      </CardsContainer>
    </div>
  )
}

export { ResourceDataCardList }
