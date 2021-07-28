import { CellProps } from 'src/components/Table/Loading'
import { EmptyDataProps } from 'src/components/EmptyData'
import { PaginationActionsProps } from 'src/components/Pagination'

export interface TableWrapperProps {
  isLoading?: boolean
  loadingTableCells?: CellProps[]
  isEmpty?: boolean
  emptyData?: EmptyDataProps
  paginationData?: {
    pageCount: number
    paginationProps: PaginationActionsProps
  }
}
