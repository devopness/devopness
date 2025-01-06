import type { PaginationProps } from '@devopness/ui-react'

import type { EmptyDataProps } from 'src/components/EmptyData'
import type { CellProps } from 'src/components/Table/Loading'

interface TableWrapperProps {
  isLoading?: boolean
  loadingTableCells?: readonly CellProps[]
  isEmpty?: boolean
  emptyData?: EmptyDataProps
  paginationData?: {
    pageCount: number
    paginationProps: PaginationProps
  }
  height?: string
}
interface TableGridWithPaginationProps {
  height?: string
}

export type { TableWrapperProps, TableGridWithPaginationProps }
