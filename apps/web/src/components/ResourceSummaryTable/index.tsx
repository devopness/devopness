import React, { useMemo } from 'react'
import type { Column } from 'react-table'

import { isUndefined } from 'lodash'
import path from 'path'

import { ACTION_ICON_SIZE, RESOURCE_SCHEMAS, STATIC_COLUMNS } from './constants'
import type {
  ResourceSummaryTableProps,
  TableColumns,
  TableData,
} from './types'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Link from 'src/components/Link'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import type LoadingTable from 'src/components/Table/Loading'
import { RowVariation } from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import {
  resourceTypeToIconColorMapper,
  resourceTypeToIconMapper,
} from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { textDefinitions } from 'src/utils/text-definitions'
import { isDefined } from 'src/utils/type-guards'

const DEFAULT_EMPTY_TABLE_IMAGE = getImageAssetURLFor('applications_module.svg')

/**
 * Creates loading table cells information, used in TableWrapper,
 * based on table schema and column data
 */
function generateLoadingSkeleton({
  schema,
  data,
}: {
  schema: NonNullable<ResourceSummaryTableProps['schema']>
  data: Array<Pick<Column<TableData>, 'accessor' | 'Header'>>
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
    () => props.schema ?? RESOURCE_SCHEMAS[resourceType] ?? {},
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
          {
            value: 'key',
          },
          {
            value: 'hostname',
            header: 'hostname',
          },
        ],
        Cell: ({ value, row }) => (
          <CellWrapper
            icon={resourceTypeToIconMapper[resourceType]}
            iconBackgroundColor={getColor(
              resourceTypeToIconColorMapper[resourceType]
            )}
            value={
              <Tooltip
                title={value || ''}
                enableOnlyWithEllipsisPoints
              >
                <Link
                  isExternalUrl={false}
                  to={path.join(basePath, String(row.original.id))}
                >
                  {value}
                </Link>
              </Tooltip>
            }
          />
        ),
      },
      ...STATIC_COLUMNS,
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
            <ConditionalComponent condition={Boolean(schema.actions?.details)}>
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
            </ConditionalComponent>
            <ConditionalComponent
              condition={!isUndefined(schema.actions?.deploy)}
            >
              <Tooltip
                title={textDefinitions.deploy.button.disabledTooltip}
                disableHoverListener={schema.actions?.deploy}
              >
                <Button
                  type="button"
                  typeSize="medium"
                  onClick={() => {
                    navigateCallback('deploy', row.original)
                  }}
                  disabled={!schema.actions?.deploy}
                >
                  deploy
                </Button>
              </Tooltip>
            </ConditionalComponent>
            <ConditionalComponent condition={Boolean(schema.actions?.remove)}>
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
            </ConditionalComponent>
          </ActionsContainer>
        ),
      },
    ] satisfies TableColumns
  )
    // Create default header field using accessor, when header is undefined
    .map(({ Header, ...rest }) => ({
      Header: !isDefined(Header) ? rest.accessor.split('_').join(' ') : Header,
      ...rest,
    }))
    // Create columns based on aliases: duplicates the column and changes the accessor
    .reduce<Array<Column<TableData>>>((accumulator, column) => {
      if ('alias' in column && isDefined(column.alias)) {
        return [
          ...accumulator,
          column,
          ...column.alias.map(({ value, header }) => ({
            ...column,
            accessor: value,
            Header: header ?? value,
          })),
        ] as Array<Column<TableData>>
      }
      return [
        ...accumulator,
        column,
      ]
    }, [])
    // By default, all columns will be hidden, use schema.{column_key} to enable them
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

export { ResourceSummaryTable }
