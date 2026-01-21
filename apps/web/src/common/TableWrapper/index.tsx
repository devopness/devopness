'use client'

import type { PropsWithChildren } from 'react'
import React, { memo } from 'react'

import EmptyData from 'src/app/_components/EmptyData'
import Pagination from 'src/app/_components/Pagination'
import LoadingTable from 'src/components/Table/Loading'
import useDebounce from 'src/hooks/useDebounce'
import { TableGridWithPagination } from './styled'
import type {
  TableGridWithPaginationProps,
  TableWrapperProps,
} from './TableWrapper.types'

function TableGridWithPaginationComponent({
  height,
  children,
}: PropsWithChildren<TableGridWithPaginationProps>) {
  return (
    <TableGridWithPagination height={height}>
      {children}
    </TableGridWithPagination>
  )
}

function TableWrapper({
  isLoading = false,
  loadingTableCells = [],
  isEmpty = false,
  emptyData,
  paginationData,
  children,
  height,
}: PropsWithChildren<TableWrapperProps>) {
  const delay = useDebounce<boolean>(isLoading, 500)
  if (children) {
    if ((isLoading || delay) && loadingTableCells?.length) {
      return <LoadingTable cells={loadingTableCells} />
    } else if (isEmpty && emptyData) {
      return (
        <React.Fragment>
          {children}
          <EmptyData
            isSmallContainer={Boolean(emptyData?.isSmallContainer)}
            image={emptyData.image}
            message={emptyData.message || ''}
          />
        </React.Fragment>
      )
    }
    return (
      <React.Fragment>
        {!paginationData && children}
        {paginationData && (
          <TableGridWithPaginationComponent height={height}>
            {children}
            {paginationData.pageCount > 1 && (
              <Pagination {...paginationData.paginationProps} />
            )}
          </TableGridWithPaginationComponent>
        )}
      </React.Fragment>
    )
  }
  return <React.Fragment />
}

export default memo(TableWrapper)
