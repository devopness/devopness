import React from 'react'
import { Pagination, ResourceCard } from '@devopness/ui-react'
import type { ResourceCardProps } from '@devopness/ui-react'
import type usePagination from 'src/hooks/usePagination'

import { GridContainer, GridWrapper } from './CardGrid.style'
import CreateResourceCard from './CreateResourceCard'

/**
 * The `CardGrid` component displays a responsive grid of resource cards with pagination.
 *
 * The grid layout is:
 * - Desktop: 4 columns
 * - Tablet: 2 columns
 * - Mobile: 1 column
 *
 * The first card slot is always reserved for the "Create <resource>" action card.
 * Each route should define its own page size constant based on desired rows and columns.
 *
 * Example: For a 4x2 grid (8 total cards), use perPage=7 (7 resources + 1 create card = 8 total)
 */
export type CardGridProps = {
  resourceType: string
  resources: ResourceCardProps[]
  onCreateResource?: () => void
  pageCount: number
} & Pick<ReturnType<typeof usePagination>, 'pagination'>

const CardGrid: React.FC<CardGridProps> = ({
  resourceType,
  resources,
  onCreateResource,
  pageCount,
  pagination,
}) => {
  return (
    <GridWrapper>
      <GridContainer>
        {/* Always render create card first */}
        <CreateResourceCard
          resourceType={resourceType}
          onClick={onCreateResource}
        />

        {resources.map((resource) => (
          <ResourceCard
            key={resource.name}
            onClick={resource.onClick}
            {...resource}
          />
        ))}
      </GridContainer>

      {/* Only render pagination if there are more than one page */}
      {pageCount > 1 && <Pagination {...pagination} />}
    </GridWrapper>
  )
}

export default CardGrid
