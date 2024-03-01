import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import type { ResourceSummaryTable } from '.'
import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'
import type usePagination from 'src/hooks/usePagination'

type NavigateCallbackProps = Parameters<
  typeof ResourceSummaryTable
>[0]['navigateCallback']

type TableData = {
  id?: number
  name?: string
  stack?: string
  repository?: string
  last_deployments?: SdkModels.ApplicationLastDeployments
  operation_human_readable?: string
  operation?: string
  target?: string
  key?: string
  value?: string
  hostname?: string
  actions?: any
  created_at?: string
  updated_at?: string
  provider_name_human_readable?: string
  ip_address?: string
  port?: number | string
  protocol?: string
  direction?: string
  cidr_block?: string
  command?: string
  pattern_human_readable?: string
  run_as_user?: string
  fingerprint?: string
  version?: string | null
  type?: string
  // This is because in VariableRelation 'description' is nullable
  // see: https://github.com/devopness/devopness/blob/575dc3b69582a4737ff35fe3f92eb9410e2394a7/packages/sdks/javascript/src/api/generated/models/variable-relation.ts#L48
  description?: string | null
  requiredBy?: string
  region?: string
  region_zone?: string
  email?: string
}

type TableColumns = Array<
  Column<TableData> & {
    Header?: NonNullable<Column<TableData>['Header']>
    alias?: Array<{
      value: keyof TableData
      header?: string
    }>
  }
>

type ResourceSummaryTableProps = {
  /**
   * Used to fetch default table schema and (icon & color) for name column
   */
  resourceType: ResourceType | DevopnessResourceType
  data: Array<
    Omit<TableData, 'actions'> &
      Partial<
        Pick<
          SdkModels.Application,
          | 'programming_language'
          | 'framework'
          | 'source_provider'
          | 'repository'
        >
      >
  >
  /** Base path for URLs used in resource details link */
  basePath: string
  /** Override default resourceType table schema */
  schema?: {
    [column in Exclude<keyof TableData, 'actions' | 'operation'>]?: boolean
  } & {
    /**
     * Used to show/hide and enable/disable action buttons
     */
    actions?: {
      /**
       * manage: show/hide manage button (true: show, false/undefined: hide)
       */
      manage?: boolean
      /**
       * details: show/hide details button (true: show, false/undefined: hide)
       */
      details?: boolean
      /**
       * deploy: show/hide and enable/disable deploy button (true: show, false: disable, undefined: hide)
       */
      deploy?: boolean
      /**
       * remove: show/hide remove button (true: show, false/undefined: hide)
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
  pageCount?: number | null
  columnSort?: Array<keyof NonNullable<ResourceSummaryTableProps['schema']>>
} & Pick<ReturnType<typeof usePagination>, 'pagination'>

export type {
  NavigateCallbackProps,
  ResourceSummaryTableProps,
  TableData,
  TableColumns,
}
