import type { Column } from 'react-table'

import type { ResourceSummaryTable } from '.'
import type { STATIC_COLUMNS } from './constants'
import type usePagination from 'src/hooks/usePagination'

type NavigateCallbackProps = Parameters<
  typeof ResourceSummaryTable
>[0]['navigateCallback']

type TableDataKeys = (typeof STATIC_COLUMNS)[number]['accessor'] | 'actions'

type TableData = {
  id: number | string | undefined
  projectId: number | string | undefined
} & {
  [key in TableDataKeys]?: React.ReactNode
}

type TableColumns = Array<Column<TableData>>

type ResourceSummaryTableProps = {
  data: Array<Omit<TableData, 'actions'>>
  /** Override default resourceType table schema */
  schema: {
    [column in Exclude<TableDataKeys, 'actions'>]?: boolean
  } & {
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
  }
  /** Whether to show loading table skeleton */
  isLoading: boolean
  /** Navigation handler for action buttons */
  navigateCallback: (
    action: keyof NonNullable<
      NonNullable<ResourceSummaryTableProps['schema']>['actions']
    >,
    rowData: TableData
  ) => void
  pageCount: number | null | undefined
  emptyTableImage?: string
  emptyTableMessage?: string
  disabledDeployTooltipMessage?: string
  columnSort?: Array<keyof NonNullable<ResourceSummaryTableProps['schema']>>
} & Pick<ReturnType<typeof usePagination>, 'pagination'>

export type {
  NavigateCallbackProps,
  ResourceSummaryTableProps,
  TableData,
  TableColumns,
}
