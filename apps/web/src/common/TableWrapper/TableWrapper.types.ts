import type { EmptyDataProps } from 'src/components/EmptyData'
import type { PaginationActionsProps } from 'src/components/Pagination'
import type { CellProps } from 'src/components/Table/Loading'

export interface TableWrapperProps {
  isLoading?: boolean
  loadingTableCells?: readonly CellProps[]
  isEmpty?: boolean
  emptyData?: EmptyDataProps
  paginationData?: {
    pageCount: number
    paginationProps: PaginationActionsProps
  }
  height?: string
}
