import type React from 'react'
import type { ButtonProps, Icon } from '@devopness/ui-react'
import type { Column } from 'react-table'
import type TableWrapper from 'src/common/TableWrapper'
import type { ActionButtons } from 'src/components/SubMenu'
import type Table from 'src/components/Table'
import type usePagination from 'src/hooks/usePagination'

import type { ResourceSummaryTable } from '.'

type NavigateCallbackProps = Parameters<
  typeof ResourceSummaryTable
>[0]['navigateCallback']

type TableData = {
  id: number | string | undefined
} & {
  [key in string]: React.ReactNode | any
}

type TableColumns = Column<TableData>[]

type CustomAction = Omit<ButtonProps, 'children' | 'onClick'> & {
  /** Button text */
  label: string
  /** Icon name from @devopness/ui-react (optional) */
  icon?: Icon
  /** Whether this action should appear in the table header */
  inHeader?: boolean
  /** Whether this action should appear in the table cells */
  inCell?: boolean
  /** Optional tooltip */
  tooltip?: string
  /** Disable button condition */
  disabled?: boolean
  /** Custom color */
  color?: string
  /** Callback key to identify which action was clicked */
  name: string
}

interface CustomTableData extends TableData {
  /** Plain text version of the resource name for mobile cards */
  namePlain?: string | null
  /** Label displayed above the title in mobile cards (e.g., 'NAME') */
  cardHeaderLabel?: React.ReactNode
}

type ResourceSummaryTableProps = {
  data: CustomTableData[]
  /** Table schema defining how to handle each column */
  schema: readonly {
    /** whether to align the column header to the left, center or right */
    alignColumn?: 'left' | 'center' | 'right'
    /** label to be displayed in mobile cards */
    label?: string
    /** column header, overrides name */
    header?: string
    /** column name, used to access fields from data and as header, if undefined */
    name: string
    /** column tooltip, used to add a tooltip to the column header */
    tooltip?: string
  }[]
  /**
   * Used to show/hide and enable/disable action buttons
   */
  actions?: {
    /**
     * show/hide link button (boolean: show enabled/disabled, undefined: hide)
     */
    link?: boolean
    /**
     * show/hide add button (boolean: show enabled/disabled, undefined: hide)
     */
    add?: boolean
    /**
     * show/hide accept button (boolean: show enabled/disabled, undefined: hide)
     */
    accept?: boolean
    /**
     * show/hide actions button (array of strings: show enabled/disabled according to array length, undefined: hide)
     */
    actions?: { name: string }[]
    /**
     * show/hide reject button (boolean: show enabled/disabled, undefined: hide)
     */
    reject?: boolean
    /**
     * show/hide run button (boolean: show enabled/disabled, undefined: hide)
     */
    run?: boolean
    /**
     * show/hide deploy button (boolean: show enabled/disabled, undefined: hide)
     */
    deploy?: boolean
    /**
     * show/hide remove button (boolean: show enabled/disabled, undefined: hide)
     */
    remove?: boolean
    /**
     * show/hide unlink button (boolean: show enabled/disabled, undefined: hide)
     */
    unlink?: boolean
    /**
     * show/hide invitations button (boolean: show enabled/disabled, undefined: hide)
     */
    invitations?: boolean
    /**
     * show/hide members button (boolean: show enabled/disabled, undefined: hide)
     */
    members?: boolean
    /** Custom buttons for header or row cells */
    customActions?: CustomAction[]
  }
  /** Whether to show loading table skeleton */
  isLoading: boolean
  /** Navigation handler for action buttons */
  navigateCallback: (
    action:
      | keyof NonNullable<NonNullable<ResourceSummaryTableProps['actions']>>
      | NonNullable<
          NonNullable<ResourceSummaryTableProps['actions']>['customActions']
        >[number]['name'],
    rowData: TableData
  ) => void
  navigateUrl?: (
    ...props: [
      ...Parameters<
        React.ComponentPropsWithoutRef<typeof ActionButtons>['navigateUrl']
      >,
      TableData,
    ]
  ) => string
  pageCount: number | null | undefined
  emptyTableImage?: string
  emptyTableMessage?: string
  disabledDeployTooltipMessage?: string
  tableWrapperProps?: React.ComponentPropsWithoutRef<typeof TableWrapper>
  tableProps?: React.ComponentPropsWithoutRef<typeof Table>
  resourceTypeHumanReadable?: string
  onAdd?: () => void
  onLink?: () => void
} & Pick<ReturnType<typeof usePagination>, 'pagination'>

export type {
  CustomTableData,
  NavigateCallbackProps,
  ResourceSummaryTableProps,
  TableColumns,
  TableData,
}
