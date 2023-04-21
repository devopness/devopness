import { EmptyDataProps } from 'src/components/EmptyData'
import { PaginationActionsProps } from 'src/components/Pagination'
import { CellProps } from 'src/components/Table/Loading'

export interface TableWrapperProps {
  isLoading?: boolean
  loadingTableCells?: CellProps[]
  isEmpty?: boolean
  emptyData?: EmptyDataProps
  paginationData?: {
    pageCount: number
    paginationProps: PaginationActionsProps
  }
  height?: string
}
