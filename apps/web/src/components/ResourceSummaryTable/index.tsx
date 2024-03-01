import React, { useMemo } from 'react'
import type { Column } from 'react-table'

import { ACTION_ICON_SIZE, STATIC_COLUMNS } from './constants'
import type {
  ResourceSummaryTableProps,
  TableColumns,
  TableData,
} from './types'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import type LoadingTable from 'src/components/Table/Loading'
import { RowVariation } from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { isDefined } from 'src/utils/type-guards'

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
      }) satisfies Parameters<typeof LoadingTable>[0]['cells'][number]
  )
}

function ResourceSummaryTable({
  data,
  isLoading,
  navigateCallback,
  pageCount,
  pagination,
  columnSort,
  emptyTableImage,
  emptyTableMessage,
  disabledDeployTooltipMessage,
  schema,
}: ResourceSummaryTableProps) {
  const columns = (
    [
      ...STATIC_COLUMNS,
      {
        accessor: 'actions',
        Header: isDefined(schema.actions?.manage)
          ? () => (
              <Button
                onClick={() => {
                  navigateCallback('manage', {
                    id: undefined,
                    projectId: undefined,
                  })
                }}
                disabled={!schema.actions?.manage}
              >
                manage
              </Button>
            )
          : '',
        Cell: ({ row }) => (
          <ActionsContainer key={row.id}>
            <ConditionalComponent condition={isDefined(schema.actions?.accept)}>
              <Button
                type="button"
                typeSize="medium"
                buttonType={ButtonType.OutlinedSecondary}
                borderColor={getColor('tailwind.gray.400')}
                color={getColor('tailwind.gray.400')}
                onClick={() => {
                  navigateCallback('accept', row.original)
                }}
                disabled={!schema.actions?.accept}
              >
                accept
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(schema.actions?.deploy)}>
              <Tooltip
                title={disabledDeployTooltipMessage ?? ''}
                disableHoverListener={!!schema.actions?.deploy}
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
            <ConditionalComponent condition={isDefined(schema.actions?.remove)}>
              <Button
                noMargin
                noPadding
                typeSize="medium"
                icon="delete"
                buttonType={ButtonType.Borderless}
                color={getColor('tailwind.red.500')}
                onClick={() => navigateCallback('remove', row.original)}
                iconSize={ACTION_ICON_SIZE}
                disabled={!schema.actions?.remove}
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
    .map((column) => ({
      Header:
        'Header' in column && isDefined(column.Header)
          ? column.Header
          : column.accessor.split('_').join(' '),
      ...column,
    }))
    // By default, all columns will be hidden, use schema.{column_key} to enable them
    .filter((column) => {
      const accessorSchema = schema[column.accessor]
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
        image: emptyTableImage,
        message: emptyTableMessage,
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
        alignEndLastColumn={Object.keys(schema.actions ?? {}).length > 0}
      />
    </TableWrapper>
  )
}

export { ResourceSummaryTable }
