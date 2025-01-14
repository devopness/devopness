import React, { useMemo } from 'react'
import type { Column } from 'react-table'

import type {
  ResourceSummaryTableProps,
  TableColumns,
  TableData,
} from './types'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { ActionButtons } from 'src/components/SubMenu'
import Table from 'src/components/Table'
import type LoadingTable from 'src/components/Table/Loading'
import { RowVariation } from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import { EMPTY_CONTENT } from 'src/constants/content'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { isDefined } from 'src/utils/type-guards'

const ACTION_ICON_SIZE = 18

/**
 * Creates loading table cells information, used in TableWrapper,
 * based on table schema and column data
 */
function generateLoadingSkeleton({
  actions,
  data,
}: {
  actions: ResourceSummaryTableProps['actions']
  data: Array<Pick<Column<TableData>, 'accessor' | 'Header'>>
}) {
  return data.map(
    ({ accessor, Header }) =>
      ({
        name: typeof Header === 'function' ? '' : String(Header),
        rowVariation:
          accessor !== 'actions'
            ? RowVariation.BAR_EFFECT
            : Object.keys(actions ?? {}).length > 1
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
  navigateUrl,
  pageCount,
  pagination,
  emptyTableImage,
  emptyTableMessage,
  disabledDeployTooltipMessage,
  schema,
  actions,
  tableWrapperProps,
  tableProps,
  resourceTypeHumanReadable,
}: ResourceSummaryTableProps) {
  const columns = (
    [
      ...schema.map(({ name, header }) => ({
        accessor: name,
        Header: header,
        Cell: ({ value }: any) => {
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
      })),
      {
        accessor: 'actions',
        Header: isDefined(actions?.link ?? actions?.add)
          ? () => (
              <>
                <ConditionalComponent condition={isDefined(actions?.link)}>
                  <Button
                    onClick={() => {
                      navigateCallback('link', { id: undefined })
                    }}
                    disabled={!actions?.link}
                    icon="link"
                  >
                    link {resourceTypeHumanReadable}
                  </Button>
                </ConditionalComponent>
                <ConditionalComponent condition={isDefined(actions?.add)}>
                  <Button
                    onClick={() => {
                      navigateCallback('add', { id: undefined })
                    }}
                    disabled={!actions?.add}
                    icon="plus"
                  >
                    add {resourceTypeHumanReadable}
                  </Button>
                </ConditionalComponent>
              </>
            )
          : '',
        Cell: ({ row }: any) => (
          <ActionsContainer key={row.id}>
            <ConditionalComponent condition={isDefined(actions?.actions)}>
              <ActionButtons
                navigateUrl={(pathname) =>
                  navigateUrl?.(pathname, row.original) ?? ''
                }
                actions={{
                  enable: true,
                  operations: actions?.actions,
                }}
              />
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.accept)}>
              <Button
                type="button"
                typeSize="medium"
                buttonType={ButtonType.OutlinedSecondary}
                borderColor={getColor('gray.600')}
                color={getColor('gray.600')}
                onClick={() => {
                  navigateCallback('accept', row.original)
                }}
                disabled={!actions?.accept || row.original.id === 0}
              >
                accept
              </Button>
            </ConditionalComponent>
            <ConditionalComponent
              condition={isDefined(actions?.['team-memberships'])}
            >
              <Button
                type="button"
                typeSize="medium"
                onClick={() => {
                  navigateCallback('team-memberships', row.original)
                }}
                disabled={
                  !actions?.['team-memberships'] || row.original.id === 0
                }
              >
                team memberships
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.invitations)}>
              <Button
                type="button"
                typeSize="medium"
                buttonType={ButtonType.OutlinedSecondary}
                onClick={() => {
                  navigateCallback('invitations', row.original)
                }}
                disabled={!actions?.invitations || row.original.id === 0}
              >
                invitations
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.members)}>
              <Button
                type="button"
                typeSize="medium"
                onClick={() => {
                  navigateCallback('members', row.original)
                }}
                disabled={!actions?.members || row.original.id === 0}
              >
                members
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.run)}>
              <Tooltip
                title={disabledDeployTooltipMessage ?? ''}
                disableHoverListener={!!actions?.run}
              >
                <Button
                  type="button"
                  buttonType={ButtonType.OutlinedSecondary}
                  color={getColor('purple.800')}
                  iconSize={ACTION_ICON_SIZE}
                  typeSize="medium"
                  onClick={() => {
                    navigateCallback('run', row.original)
                  }}
                  disabled={!actions?.run || row.original.id === 0}
                  icon="devopness"
                >
                  run
                </Button>
              </Tooltip>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.deploy)}>
              <Tooltip
                title={disabledDeployTooltipMessage ?? ''}
                disableHoverListener={!!actions?.deploy}
              >
                <Button
                  type="button"
                  typeSize="medium"
                  onClick={() => {
                    navigateCallback('deploy', row.original)
                  }}
                  disabled={!actions?.deploy || row.original.id === 0}
                >
                  deploy
                </Button>
              </Tooltip>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.remove)}>
              <Button
                noMargin
                noPadding
                typeSize="medium"
                icon="delete"
                buttonType={ButtonType.Borderless}
                color={getColor('red.500')}
                onClick={() => navigateCallback('remove', row.original)}
                iconSize={ACTION_ICON_SIZE}
                disabled={!actions?.remove || row.original.id === 0}
              >
                remove
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.unlink)}>
              <Button
                noMargin
                noPadding
                typeSize="medium"
                icon="unlink"
                buttonType={ButtonType.Borderless}
                color={getColor('red.500')}
                onClick={() => navigateCallback('unlink', row.original)}
                iconSize={ACTION_ICON_SIZE}
                disabled={!actions?.unlink || row.original.id === 0}
              >
                unlink
              </Button>
            </ConditionalComponent>
          </ActionsContainer>
        ),
      },
    ] satisfies TableColumns
  )
    // Create default header field using accessor, when header is undefined
    .map((column) => ({
      ...column,
      Header:
        'Header' in column && isDefined(column.Header)
          ? column.Header
          : column.accessor.split('_').join(' '),
    }))

  // Remove duplicate column declarations, using 'accessor' field as unique identifier
  const uniqueColumns = useMemo(
    () => [
      ...new Map(
        columns.slice(0, !isDefined(actions) ? -1 : undefined).map((column) => [
          column.accessor,
          column,
        ])
      ).values(),
    ],
    [
      actions,
      columns,
    ]
  )

  const loadingSkeleton = useMemo(
    () => generateLoadingSkeleton({ data: uniqueColumns, actions }),
    [
      uniqueColumns,
      actions,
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
      {...tableWrapperProps}
    >
      <Table<TableData>
        data={data}
        columns={uniqueColumns}
        hoverColor={getColor('purple.50')}
        alignEndLastColumn={Object.keys(actions ?? {}).length > 0}
        {...tableProps}
      />
    </TableWrapper>
  )
}

export { ResourceSummaryTable }
