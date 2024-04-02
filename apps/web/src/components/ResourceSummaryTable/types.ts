import type { Column } from 'react-table'

import type { ResourceSummaryTable } from '.'
import type usePagination from 'src/hooks/usePagination'

type NavigateCallbackProps = Parameters<
  typeof ResourceSummaryTable
>[0]['navigateCallback']

type TableData = {
  id: number | string | undefined
  projectId: number | string | undefined
} & {
  [key in string]: React.ReactNode | any
}

type TableColumns = Column<TableData>[]

type ResourceSummaryTableProps = {
  data: TableData[]
  /** Table schema defining how to handle each column */
  schema: {
    /** column name, used to access fields from data and as header, if undefined */
    name: string
    /** column header, overrides name */
    header?: string
  }[]
  /**
   * Used to show/hide and enable/disable action buttons
   */
  actions?: {
    /**
     * manage: show/hide manage button (boolean: show enabled/disabled, undefined: hide)
     */
    manage?: boolean
    /**
     * accept: show/hide accept button (boolean: show enabled/disabled, undefined: hide)
     */
    accept?: boolean
    /**
     * deploy: show/hide and enable/disable deploy button boolean: show enabled/disabled, undefined: hide)
     */
    deploy?: boolean
    /**
     * remove: show/hide remove button (boolean: show enabled/disabled, undefined: hide)
     */
    remove?: boolean
  }
  /** Whether to show loading table skeleton */
  isLoading: boolean
  /** Navigation handler for action buttons */
  navigateCallback: (
    action: keyof NonNullable<
      NonNullable<ResourceSummaryTableProps['actions']>
    >,
    rowData: TableData
  ) => void
  pageCount: number | null | undefined
  emptyTableImage?: string
  emptyTableMessage?: string
  disabledDeployTooltipMessage?: string
} & Pick<ReturnType<typeof usePagination>, 'pagination'>

export type {
  NavigateCallbackProps,
  ResourceSummaryTableProps,
  TableData,
  TableColumns,
}
