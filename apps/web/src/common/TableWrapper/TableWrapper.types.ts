import type {
  EmptyDataProps,
  PaginationProps,
  TableCellProps,
} from '@devopness/ui-react'

interface TableWrapperProps {
  isLoading?: boolean
  loadingTableCells?: readonly TableCellProps[]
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
