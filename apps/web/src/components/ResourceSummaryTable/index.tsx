import { useMemo } from 'react'
import {
  ActionsContainer,
  Button,
  Tooltip,
  Table,
  TableLoading,
  TableLoadingRowVariation,
} from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import { ActionButtons } from 'src/components/SubMenu'
import { EMPTY_CONTENT } from 'src/constants/content'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor } from 'src/helpers/theme'
import { getTextContent } from 'src/utils/getTextContent'
import QuestionIcon from '@components/QuestionIcon'
import { isDefined } from 'src/utils/typeGuards'

import { StyledTooltipTextWrapper } from './styled'
import type {
  ResourceSummaryTableProps,
  TableColumns,
  TableData,
} from './types'

const ACTION_ICON_SIZE = 18

type LoadingColumn = {
  accessorKey: string
  header: string | (() => unknown)
}

/**
 * Creates loading table cells information, used in TableWrapper,
 * based on table schema and column data
 */
function generateLoadingSkeleton({
  actions,
  data,
}: {
  actions: ResourceSummaryTableProps['actions']
  data: LoadingColumn[]
}) {
  return data.map(
    ({ accessorKey, header }) =>
      ({
        name: typeof header === 'function' ? '' : getTextContent(header),
        rowVariation:
          accessorKey !== 'actions'
            ? TableLoadingRowVariation.BAR_EFFECT
            : Object.keys(actions ?? {}).length > 1
              ? TableLoadingRowVariation.TWO_BUTTONS_EFFECT
              : TableLoadingRowVariation.ONE_BUTTON_EFFECT,
        alignEnd: accessorKey === 'actions',
      }) satisfies Parameters<typeof TableLoading>[0]['cells'][number]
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
      ...schema.map(({ alignColumn, name, header, tooltip }) => ({
        accessorKey: name,
        alignColumn,
        header: !isDefined(tooltip)
          ? header
          : () => (
              <>
                <span>{header}</span>
                <Tooltip
                  title={tooltip}
                  placement="right-start"
                  styles={{
                    color: getColor('white'),
                  }}
                  style={{
                    padding: '0 2px',
                    height: '1rem',
                  }}
                >
                  <QuestionIcon />
                </Tooltip>
              </>
            ),
        cell: (data: any) => {
          const value = data?.getValue()

          if (!isDefined(value)) return <>{EMPTY_CONTENT}</>

          return (
            <Tooltip
              enableOnlyWithEllipsisPoints
              title={
                <StyledTooltipTextWrapper>{value}</StyledTooltipTextWrapper>
              }
            >
              {value}
            </Tooltip>
          )
        },
      })),
      {
        accessorKey: 'actions',
        header: isDefined(
          actions?.link ?? actions?.add ?? actions?.customActions
        )
          ? () => (
              <>
                <ConditionalComponent condition={isDefined(actions?.link)}>
                  <Button
                    onClick={() => {
                      navigateCallback('link', {
                        id: undefined,
                      })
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
                      navigateCallback('add', {
                        id: undefined,
                      })
                    }}
                    disabled={!actions?.add}
                    icon="plus"
                  >
                    add {resourceTypeHumanReadable}
                  </Button>
                </ConditionalComponent>

                {/* Custom header actions */}
                {actions?.customActions
                  ?.filter((a) => a.inHeader)
                  .map(
                    ({
                      inHeader: _inHeader,
                      inCell: _inCell,
                      tooltip,
                      name,
                      label,
                      ...buttonProps
                    }) => (
                      <Tooltip
                        key={name}
                        title={tooltip ?? ''}
                        disableHoverListener={!tooltip}
                      >
                        <Button
                          {...buttonProps}
                          onClick={() =>
                            navigateCallback(name as any, {
                              id: undefined,
                            })
                          }
                        >
                          {label}
                        </Button>
                      </Tooltip>
                    )
                  )}
              </>
            )
          : '',
        cell: ({ row }) => (
          <ActionsContainer key={row.id}>
            {/* Custom cell actions */}
            {actions?.customActions
              ?.filter((a) => a.inCell)
              .map(
                ({
                  inHeader: _inHeader,
                  inCell: _inCell,
                  tooltip,
                  name,
                  label,
                  ...buttonProps
                }) => (
                  <Tooltip
                    key={name}
                    title={tooltip ?? ''}
                    disableHoverListener={!tooltip}
                  >
                    <Button
                      {...buttonProps}
                      onClick={() =>
                        navigateCallback(name as any, row.original)
                      }
                    >
                      {label}
                    </Button>
                  </Tooltip>
                )
              )}

            <ConditionalComponent
              condition={
                isDefined(actions?.actions) && actions.actions.length === 1
              }
            >
              <NavigationLink
                hideUnderline
                hideUnderlineOnHover
                to={
                  isDefined(navigateUrl) && isDefined(actions?.actions?.at(0))
                    ? navigateUrl(actions.actions[0].name, row.original)
                    : ''
                }
              >
                <Button
                  type="button"
                  typeSize="medium"
                >
                  {isDefined(actions?.actions?.at(0)) &&
                  'label' in actions.actions[0] &&
                  typeof actions.actions[0].label === 'string'
                    ? actions.actions[0].label
                    : (actions?.actions?.at(0)?.name.replace('-', ' ') ?? '')}
                </Button>
              </NavigationLink>
            </ConditionalComponent>
            <ConditionalComponent
              condition={
                isDefined(actions?.actions) && actions.actions.length > 1
              }
            >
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
                onClick={() => {
                  navigateCallback('accept', row.original)
                }}
                disabled={!actions?.accept || row.original.id === 0}
              >
                accept
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.edit)}>
              <Button
                noPadding
                typeSize="medium"
                icon="edit"
                buttonType="borderless"
                color={getColor('blue.800')}
                iconColor={getColor('blue.800')}
                iconSize={ACTION_ICON_SIZE}
                onClick={() => {
                  navigateCallback('edit', row.original)
                }}
                disabled={!actions?.edit || row.original.id === 0}
                style={{ padding: '0 8px' }}
              >
                edit
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.invitations)}>
              <Button
                type="button"
                typeSize="medium"
                buttonType="outlinedSecondary"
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
            <ConditionalComponent condition={isDefined(actions?.reject)}>
              <Button
                noPadding
                typeSize="medium"
                icon="delete"
                buttonType="borderless"
                color={getColor('red.500')}
                onClick={() => navigateCallback('reject', row.original)}
                iconSize={ACTION_ICON_SIZE}
                disabled={!actions?.reject || row.original.id === 0}
                style={{ padding: '0 8px' }}
              >
                reject
              </Button>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.run)}>
              <Tooltip
                title={disabledDeployTooltipMessage ?? ''}
                disableHoverListener={!!actions?.run}
              >
                <Button
                  type="button"
                  buttonType="outlinedSecondary"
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
                title={
                  isDefined(actions?.deploy) && !actions.deploy
                    ? (disabledDeployTooltipMessage ??
                      'This resource cannot be deployed')
                    : undefined
                }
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
              <Tooltip
                title={
                  isDefined(actions?.remove) && !actions.remove
                    ? 'This resource cannot be removed'
                    : undefined
                }
              >
                <Button
                  noPadding
                  typeSize="medium"
                  icon="delete"
                  buttonType="borderless"
                  color={getColor('red.500')}
                  onClick={() => navigateCallback('remove', row.original)}
                  iconSize={ACTION_ICON_SIZE}
                  disabled={!actions?.remove || row.original.id === 0}
                  style={{ padding: '0 8px' }}
                >
                  remove
                </Button>
              </Tooltip>
            </ConditionalComponent>
            <ConditionalComponent condition={isDefined(actions?.unlink)}>
              <Tooltip
                title={
                  isDefined(actions?.unlink) && !actions.unlink
                    ? 'This resource cannot be unlinked'
                    : undefined
                }
              >
                <Button
                  noPadding
                  typeSize="medium"
                  icon="unlink"
                  buttonType="borderless"
                  color={getColor('red.500')}
                  onClick={() => navigateCallback('unlink', row.original)}
                  iconSize={ACTION_ICON_SIZE}
                  disabled={!actions?.unlink || row.original.id === 0}
                  style={{ padding: '0 8px' }}
                >
                  unlink
                </Button>
              </Tooltip>
            </ConditionalComponent>
          </ActionsContainer>
        ),
      },
    ] satisfies TableColumns
  )
    // Create default header field using accessorKey, when header is undefined
    .map((column) => ({
      ...column,
      header:
        'header' in column && isDefined(column.header)
          ? column.header
          : column.accessorKey.split('_').join(' '),
    }))

  // Remove duplicate column declarations, using 'accessorKey' field as unique identifier
  const uniqueColumns = useMemo(
    () => [
      ...new Map(
        columns
          .slice(0, !isDefined(actions) ? -1 : undefined)
          .map((column) => [column.accessorKey, column])
      ).values(),
    ],
    [actions, columns]
  )

  const loadingSkeleton = useMemo(
    () =>
      generateLoadingSkeleton({
        data: uniqueColumns,
        actions,
      }),
    [uniqueColumns, actions]
  )

  return (
    <Table<TableData>
      data={data}
      columns={uniqueColumns}
      hoverColor={getColor('purple.50')}
      alignEndLastColumn={Object.keys(actions ?? {}).length > 0}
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
      {...tableProps}
    />
  )
}

export { ResourceSummaryTable }
