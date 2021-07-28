import React, { PropsWithChildren } from 'react'

import LoadingTable from 'src/components/Table/Loading'
import EmptyData from 'src/components/EmptyData'
import Pagination, {
  TableGridWithPaginationComponent,
} from 'src/components/Pagination'

import useDebounce from 'src/hooks/useDebounce'

import { TableWrapperProps } from './TableWrapper.types'

function TableWrapper({
  isLoading = false,
  loadingTableCells = [],
  isEmpty = false,
  emptyData,
  paginationData,
  children,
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
            smallContainer={Boolean(emptyData?.smallContainer)}
            image={emptyData.image}
            message={emptyData.message || ''}
          />
        </React.Fragment>
      )
    }
    return (
      <TableGridWithPaginationComponent>
        {children}
        {paginationData && paginationData.pageCount > 1 && (
          <Pagination {...paginationData.paginationProps} />
        )}
      </TableGridWithPaginationComponent>
    )
  }
  return <React.Fragment />
}

export default TableWrapper
