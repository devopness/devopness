import React, { useMemo } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Link from 'src/components/Link'
import { SourceAndHash } from 'src/components/SourceAndHash'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import type LoadingTable from 'src/components/Table/Loading'
import { RowVariation } from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import { EMPTY_CONTENT } from 'src/constants/content'
import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'
import {
  resourceTypeToIconColorMapper,
  resourceTypeToIconMapper,
} from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type usePagination from 'src/hooks/usePagination'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

const DEFAULT_EMPTY_TABLE_IMAGE = getImageAssetURLFor('applications_module.svg')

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
  actions?: any
  created_at?: string
  updated_at?: string
}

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
    actions?: {
      manage?: boolean
      details?: boolean
      deploy?: boolean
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

/**
 * Creates loading table cells information, used in TableWrapper,
 * based on table schema and column data
 */
function generateLoadingSkeleton({
  schema,
  data,
}: {
  schema: NonNullable<ResourceSummaryTableProps['schema']>
  data: Array<{
    accessor:
      | 'actions'
      | Omit<NonNullable<Column<TableData>['accessor']>, 'actions'>
    Header: NonNullable<Column<TableData>['Header']>
  }>
}) {
  return data.map(
    ({ accessor, Header }) =>
      ({
        name: typeof Header === 'function' ? '' : String(Header),
        rowVariation:
          accessor !== 'actions'
            ? RowVariation.BAR_EFFECT
            : Object.keys(schema.actions ?? {}).length > 1
            ? RowVariation.TWO_BUTTONS_EFFECT
            : RowVariation.ONE_BUTTON_EFFECT,
        alignEnd: accessor === 'actions',
      } satisfies Parameters<typeof LoadingTable>[0]['cells'][number])
  )
}

const DEFAULT_COLUMNS_IMPLEMENTATION = [
  {
    accessor: 'stack',
    Cell: (data) => {
      const applicationData = data.row.original as SdkModels.Application
      const icon =
        applicationData.programming_language.toLowerCase() as IconType
      const value = `${applicationData.programming_language}/${applicationData.framework}`

      return (
        <CellWrapper
          icon={icon}
          value={
            <Tooltip
              title={value}
              enableOnlyWithEllipsisPoints
            >
              {value}
            </Tooltip>
          }
        />
      )
    },
  },
  {
    accessor: 'repository',
    Cell: (data) => {
      const applicationData = data.row.original as SdkModels.Application
      let icon: IconType | undefined

      if (applicationData.source_provider) {
        icon =
          applicationData.source_provider.provider.toLowerCase() as IconType
      }

      if (!(applicationData.repository && icon)) {
        return <CellWrapper value={EMPTY_CONTENT} />
      }

      return (
        <CellWrapper
          icon={icon}
          value={
            <Tooltip
              title={applicationData.repository}
              enableOnlyWithEllipsisPoints
            >
              {applicationData.repository}
            </Tooltip>
          }
        />
      )
    },
  },
  {
    accessor: 'last_deployments',
    Header: 'current version',
    Cell: (data) => {
      const lastLiveDeployment = data.row.original.last_deployments?.live

      if (!isDefined(lastLiveDeployment)) {
        return <CellWrapper value={EMPTY_CONTENT} />
      }

      if (!isDefined(lastLiveDeployment.action_data)) {
        return <CellWrapper value={EMPTY_CONTENT} />
      }

      return (
        <SourceAndHash
          {...lastLiveDeployment.action_data}
          tooltipOptions={{
            title: isDefined(lastLiveDeployment.completed_at)
              ? `Deployed at: ${formatDateTime(
                  lastLiveDeployment.completed_at
                )}`
              : undefined,
          }}
          maxDisplayCharacters={8}
        />
      )
    },
  },
  { accessor: 'operation_human_readable', Header: 'operation type' },
  {
    accessor: 'value',
    Cell: (data) => {
      const { value } = data.row.original
      if (!isDefined(value)) return <>{EMPTY_CONTENT}</>

      return (
        <Tooltip
          title={value}
          enableOnlyWithEllipsisPoints
        >
          {value}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'target',
    Cell: (data) => {
      const { target } = data.row.original
      if (!isDefined(target)) return <>{EMPTY_CONTENT}</>

      return (
        <Tooltip
          title={target}
          enableOnlyWithEllipsisPoints
        >
          {target}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'created_at',
    Cell: (data) => {
      const { created_at } = data.row.original
      if (!isDefined(created_at)) return <>{EMPTY_CONTENT}</>

      const formattedDate = formatDateTime(created_at)
      return (
        <Tooltip
          title={formattedDate}
          enableOnlyWithEllipsisPoints
        >
          {formattedDate}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'updated_at',
    Cell: (data) => {
      const { updated_at } = data.row.original
      if (!isDefined(updated_at)) return <>{EMPTY_CONTENT}</>

      const formattedDate = formatDateTime(updated_at)
      return (
        <Tooltip
          title={formattedDate}
          enableOnlyWithEllipsisPoints
        >
          {formattedDate}
        </Tooltip>
      )
    },
  },
] satisfies Array<
  Column<TableData> & { Header?: NonNullable<Column<TableData>['Header']> }
>

const ACTION_ICON_SIZE = 18

const DEFAULT_RESOURCE_SCHEMAS = {
  application: {
    name: true,
    stack: true,
    repository: true,
    last_deployments: true,
    actions: { details: true, deploy: true },
  },
  pipeline: {
    name: true,
    operation_human_readable: true,
    updated_at: true,
    actions: {
      details: true,
      deploy: true,
    },
  },
  variable: {
    target: true,
    key: true,
    value: true,
    created_at: true,
    actions: {
      details: true,
    },
  },
  file: {
    key: true,
    created_at: true,
    actions: {
      details: true,
    },
  },
} as {
  [label in ResourceSummaryTableProps['resourceType']]?: NonNullable<
    ResourceSummaryTableProps['schema']
  >
}

function ResourceSummaryTable({
  resourceType,
  data,
  isLoading,
  navigateCallback,
  pageCount,
  pagination,
  basePath,
  columnSort,
  ...props
}: ResourceSummaryTableProps) {
  const schema = useMemo(
    () => props.schema ?? DEFAULT_RESOURCE_SCHEMAS[resourceType] ?? {},
    [
      resourceType,
      props.schema,
    ]
  )
  const columns = (
    [
      {
        accessor: 'name',
        alias: [
          'key',
        ],
        Cell: ({ column, row }) => (
          <CellWrapper
            icon={resourceTypeToIconMapper[resourceType]}
            iconBackgroundColor={getColor(
              resourceTypeToIconColorMapper[resourceType]
            )}
            value={
              <Tooltip
                title={row.original[column.id as keyof typeof row.original]}
                enableOnlyWithEllipsisPoints
              >
                <Link
                  isExternalUrl={false}
                  to={path.join(
                    basePath,
                    `${resourceType}s`,
                    String(row.original.id)
                  )}
                >
                  {row.original[column.id as keyof typeof row.original]}
                </Link>
              </Tooltip>
            }
          />
        ),
      },
      ...DEFAULT_COLUMNS_IMPLEMENTATION,
      {
        accessor: 'actions',
        Header: schema.actions?.manage
          ? () => (
              <Button
                onClick={() => {
                  navigateCallback('manage', {})
                }}
              >
                manage
              </Button>
            )
          : '',
        Cell: ({ row }) => (
          <ActionsContainer key={row.id}>
            {schema.actions?.details && (
              <Button
                type="button"
                typeSize="medium"
                color={getColor('tailwind.purple.500')}
                buttonType={ButtonType.OutlinedSecondary}
                onClick={() => {
                  navigateCallback('details', row.original)
                }}
              >
                details
              </Button>
            )}
            {schema.actions?.deploy && (
              <Button
                type="button"
                typeSize="medium"
                onClick={() => {
                  navigateCallback('deploy', row.original)
                }}
              >
                deploy
              </Button>
            )}
            {schema.actions?.remove && (
              <Button
                noMargin
                noPadding
                typeSize="medium"
                icon="delete"
                buttonType={ButtonType.Borderless}
                color={getColor('tailwind.red.500')}
                onClick={() => navigateCallback('remove', row.original)}
                iconSize={ACTION_ICON_SIZE}
              >
                remove
              </Button>
            )}
          </ActionsContainer>
        ),
      },
    ] satisfies Array<
      Column<TableData> & {
        Header?: NonNullable<Column<TableData>['Header']>
        alias?: Array<keyof TableData>
      }
    >
  )
    // Create default header field using accessor, when header is undefined
    .map(({ Header, ...rest }) => ({
      Header: !isDefined(Header) ? rest.accessor.split('_').join(' ') : Header,
      ...rest,
    }))
    // Create columns based on aliases: duplicates the column and changes the accessor
    .map((column) => {
      if ('alias' in column && isDefined(column.alias)) {
        return [
          column,
          ...column.alias.map((accessor) => ({ ...column, accessor })),
        ]
      }
      return column
    })
    // Flatten columns aliases
    .reduce<
      Array<
        Column<TableData> &
          Required<Pick<Column<TableData>, 'Header' | 'accessor'>>
      >
    >(
      (accumulator, column) => [
        ...accumulator,
        ...(Array.isArray(column)
          ? column
          : [
              column,
            ]),
      ],
      []
    )
    // By default, all columns will be hidden, use schema.{button_key} to enable them
    .filter((column) => {
      const accessorSchema = schema[column.accessor as keyof typeof schema]
      if (!isDefined(accessorSchema)) return false
      if (typeof accessorSchema === 'object')
        return Object.keys(accessorSchema).length > 0
      return accessorSchema
    })

  // Remove duplicate column declarations, using 'accessor' field as unique identifier
  const uniqueColumns = useMemo(
    () =>
      [
        ...new Map(
          columns.map((column) => [
            column.accessor,
            column,
          ])
        ).values(),
      ].sort((left, right) => {
        const sortArray = columns.map(({ accessor }) => accessor)
        return (
          (columnSort?.findIndex((value) => value === left.accessor) ??
            sortArray.findIndex((value) => value === left.accessor)) -
          (columnSort?.findIndex((value) => value === right.accessor) ??
            sortArray.findIndex((value) => value === right.accessor))
        )
      }),
    [
      columns,
      columnSort,
    ]
  )

  const loadingSkeleton = useMemo(
    () => generateLoadingSkeleton({ data: uniqueColumns, schema }),
    [
      uniqueColumns,
      schema,
    ]
  )

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingSkeleton}
      isEmpty={!data.length}
      emptyData={{
        image: DEFAULT_EMPTY_TABLE_IMAGE,
      }}
      paginationData={{
        pageCount: pageCount ?? 1,
        paginationProps: pagination,
      }}
    >
      <Table<TableData>
        data={data}
        columns={uniqueColumns}
        hoverColor={getColor('tailwind.blue.50')}
      />
    </TableWrapper>
  )
}

export { DEFAULT_RESOURCE_SCHEMAS, ResourceSummaryTable }
