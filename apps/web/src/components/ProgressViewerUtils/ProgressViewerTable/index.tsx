import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  Button,
  Status,
  TimerCounter,
  Tooltip,
  Table,
  TableCellWrapper,
  type TableColumn,
  type TableRow,
  type TableRowOriginalProps,
} from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import { EMPTY_CONTENT } from 'src/constants/content'
import loadingTableCells from 'src/constants/loadingTableCells'
import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import currentRoute from 'src/helpers/currentRoute'
import type { Icon } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'
import { getColor } from 'src/helpers/theme'
import type { useAction } from 'src/services/hooks/action'
import { useLog } from 'src/services/hooks/log'
import { isActionStatusFinished } from 'src/utils/isActionStatusFinished'
import { joinPaths } from 'src/utils/joinPaths'
import LoggerUtils from 'src/utils/LoggerUtils'
import { shouldExpandLogsByDefault } from 'src/utils/shouldExpandActionLogsByDefault'
import { formatDateTime, formatDurationTime } from 'src/utils/timeFormatters'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

import ProgressViewerDrawer from './ProgressViewerDrawer'
import { DrawerContainer, FlexContainer } from './styled'

const EMPTY_ACTIONS = getImageAssetURLFor('services_module.svg')
const DEFAULT_TARGET_ICON: Icon = 'server'
const DEFAULT_TARGET_COLOR: Color = 'purple.800'

interface ProgressViewerTableProps {
  action: ReturnType<typeof useAction>['data']
}

enum RowTypes {
  Row = 'row',
  SubRow = 'subrow',
}

interface LogReference {
  targetId: number
  order: number
}

interface ProgressViewerTableData {
  name: string | null
  actionTargetId: number | undefined
  duration: {
    id: number | undefined
    status: {
      key: SdkModels.ActionStatus | undefined
      statusHumanReadable: string | undefined
    }
    started_at: string | null | undefined
    completed_at: string | null | undefined
    created_at: string | undefined
    updated_at: string | undefined
  }
  resourceType?: string
  resource_id?: number
  status: {
    key: SdkModels.ActionStatus | undefined
    statusHumanReadable: string | undefined
    statusReasonHumanReadable: string | undefined
  }
  order: number | null
  disabled: boolean
  fixedLine?: {
    activated: boolean
    lineBackgroundColor: string
    lineHoverColor: string
  }
  rowType: RowTypes
  subRows: ProgressViewerTableData[]
  expanded?: boolean
  tableId?: string
}

interface ActionLog {
  actionLogActionId: number
  actionTargetId: number
  actionStepOrder: number
  actionLogOutput: string
}

function getInitiallyExpandedRows(
  rows: readonly ProgressViewerTableData[]
): Record<string, boolean> {
  const expandedRows: Record<string, boolean> = {}

  const visitRows = (
    currentRows: readonly ProgressViewerTableData[],
    parentId?: string
  ) => {
    currentRows.forEach((row, index) => {
      const rowId = parentId ? `${parentId}.${index}` : String(index)

      if (row.expanded) expandedRows[rowId] = true
      if (row.subRows.length > 0) visitRows(row.subRows, rowId)
    })
  }

  visitRows(rows)
  return expandedRows
}

/**
 * Expansion state kept across polls so rows the user toggled stay that way.
 */
interface ExpansionState {
  /** Action the current rows belong to; a change resets previous toggles. */
  actionId: number | undefined
  /** Last memoized defaults object, compared by identity to detect new polling data. */
  defaultRows: Record<string, boolean>
  /** Rows currently open, including manual toggles. */
  rows: Record<string, boolean>
}

/**
 * Resolves the next expansion state from fresh action data. Returns the same
 * object when nothing changed so the caller can skip a render-phase update.
 *
 * @param expansion - Current state, including the rows the user toggled manually.
 * @param actionId - Id of the action whose rows are displayed.
 * @param defaultRows - Rows that should open by default for the current action data.
 * @returns The unchanged state, or a copy with the new default rows applied.
 */
function resolveExpansion(
  expansion: ExpansionState,
  actionId: number | undefined,
  defaultRows: Record<string, boolean>
): ExpansionState {
  // A different action owns different rows, so previous toggles no longer apply.
  if (expansion.actionId !== actionId) {
    return { actionId, defaultRows, rows: defaultRows }
  }

  // defaultRows comes from a memo keyed on the action data, so a new identity
  // is the signal that polling produced rows with different default expansion.
  if (expansion.defaultRows === defaultRows) {
    return expansion
  }

  /** Copy so new defaults can be applied without losing manual toggles. */
  const rows = { ...expansion.rows }

  Object.keys(defaultRows).forEach((rowId) => {
    // Only open rows that just became expanded; the user may have toggled the others.
    if (!expansion.defaultRows[rowId]) {
      rows[rowId] = true
    }
  })

  return { ...expansion, defaultRows, rows }
}

const lineColorByStatus = {
  row: (status: SdkModels.ActionStatus) => {
    switch (status) {
      case SdkModels.ActionStatus.Pending:
      case SdkModels.ActionStatus.Waiting:
        return {
          background: 'transparent',
          hover: 'transparent',
        }
      case SdkModels.ActionStatus.Failed:
      case SdkModels.ActionStatus.Skipped:
        return {
          background: getColor('red.100'),
          hover: getColor('red.200'),
        }
      case SdkModels.ActionStatus.Queued:
      case SdkModels.ActionStatus.InProgress:
        return {
          background: getColor('blue.100'),
          hover: getColor('blue.300'),
        }
      case SdkModels.ActionStatus.Completed:
        return {
          background: 'transparent',
          hover: getColor('green.100'),
        }
      default:
        return {
          background: 'transparent',
          hover: 'transparent',
        }
    }
  },
  subRow: (status: SdkModels.ActionStatus) => {
    switch (status) {
      case SdkModels.ActionStatus.Pending:
      case SdkModels.ActionStatus.Waiting:
        return {
          background: 'transparent',
          hover: 'transparent',
        }
      case SdkModels.ActionStatus.Failed:
      case SdkModels.ActionStatus.Skipped:
        return {
          background: 'transparent',
          hover: getColor('red.100'),
        }
      case SdkModels.ActionStatus.Queued:
      case SdkModels.ActionStatus.InProgress:
        return {
          background: getColor('blue.100'),
          hover: getColor('blue.300'),
        }
      case SdkModels.ActionStatus.Completed:
        return {
          background: 'transparent',
          hover: getColor('green.100'),
        }
      case SdkModels.ActionStatus.Queued:
        return {
          background: 'transparent',
          hover: 'transparent',
        }
      default:
        return {
          background: 'transparent',
          hover: 'transparent',
        }
    }
  },
}

/**
 * Builds the navigation path to an action target resource based on the action's scope
 * @param action - The action containing scope information (organization/project/environment)
 * @param resourceType - The type of resource (e.g., 'credential', 'server')
 * @param resourceId - The ID of the resource
 * @returns The navigation path to the resource
 */
function buildActionTargetResourcePath(
  action: SdkModels.Action | undefined,
  resourceType: string,
  resourceId: number
): string {
  // Organization-level resources (e.g., credentials)
  if (action?.organization && !action?.project && !action?.environment) {
    return `/@${action.organization.url_slug}/${resourceType}s/${resourceId}`
  }

  // Project-level resources
  if (action?.project && !action?.environment) {
    return `/projects/${action.project.id}/${resourceType}s/${resourceId}`
  }

  // Environment-level resources (default)
  if (action?.project && action?.environment) {
    return `/projects/${action.project.id}/environments/${action.environment.id}/${resourceType}s/${resourceId}`
  }

  return '/'
}

function Timer(
  actionStep: SdkModels.ActionRelation | SdkModels.ActionStep | SdkModels.Action
) {
  const { Failed, Pending, Completed, InProgress, Skipped } =
    SdkModels.ActionStatus
  const resetTimer = [Pending].includes(actionStep.status)
  const stopTimer = [Failed, Skipped, Completed].includes(actionStep.status)
  const startTimer = [InProgress].includes(actionStep.status)

  return (
    <TimerCounter
      key={`timer${actionStep.id}`}
      timerStartDate={actionStep.started_at}
      timerFinalDate={actionStep.completed_at}
      shouldResetTimer={resetTimer}
      shouldStopTimer={stopTimer}
      shouldStartTimer={startTimer}
      formatDurationTime={formatDurationTime}
      formatDateTime={formatDateTime}
    />
  )
}

function ProgressViewerTable({
  action: openedAction,
}: ProgressViewerTableProps) {
  const [actionLogStorage, setActionLogStorage] = useState<ActionLog[]>([])
  const [actionStatus, setActionStatus] = useState<SdkModels.ActionStatus>()

  const [selectedLog, setSelectedLog] = useState<LogReference | null>(null)

  const hasRelatedActions =
    !!openedAction?.parent || (openedAction?.children.length ?? 0) > 0

  const { data: openedActionStepLog } = useLog(
    openedAction?.id,
    selectedLog?.targetId,
    selectedLog?.order
  )

  const findActionLogStep = useCallback(
    (targetId: number, stepOrder: number): ActionLog | null => {
      const actionLog = actionLogStorage.find(
        ({ actionTargetId, actionStepOrder, actionLogActionId }) =>
          actionTargetId === targetId &&
          actionStepOrder === stepOrder &&
          actionLogActionId === openedAction?.id
      )

      return actionLog || null
    },
    [actionLogStorage, openedAction]
  )

  const handleFetchActionStepLog = (
    targetId: number,
    actionStepOrder: number
  ): void => {
    const actionLogStep: ActionLog | null = findActionLogStep(
      targetId,
      actionStepOrder
    )
    if (actionLogStep === null) {
      setSelectedLog({
        targetId,
        order: actionStepOrder,
      })
    }
  }

  const handleActionLogStorage = () => {
    if (openedActionStepLog) {
      const { target, step } = openedActionStepLog

      setActionLogStorage((actionLogStorage: ActionLog[]) => {
        if (target?.id && step?.order) {
          return [
            ...actionLogStorage,
            {
              actionLogActionId: Number(openedAction?.id),
              actionTargetId: target.id,
              actionStepOrder: step.order,
              actionLogOutput: step?.output || '',
            },
          ]
        }
        return actionLogStorage
      })
    }
  }

  const progressViewerTableData: ProgressViewerTableData[] | undefined =
    useMemo(() => {
      if (openedAction !== null && Array.isArray(openedAction?.targets)) {
        const tableData: ProgressViewerTableData[] | undefined =
          openedAction?.targets?.map((target) => {
            const stepsTarget: SdkModels.ActionStep[] = target.steps || []
            const { Pending, InProgress, Failed, Queued, Skipped } =
              SdkModels.ActionStatus

            const isSingleTarget = openedAction?.targets?.length === 1
            const isSingleStep = openedAction?.targets?.at(0)?.total_steps === 1

            const shouldExpandLogs = shouldExpandLogsByDefault({
              isSingleTarget,
              isSingleStep,
              targetStatus: target.status,
            })

            const subRowsTargetSteps: ProgressViewerTableData[] =
              stepsTarget.map((step) => ({
                expanded: step.status === Failed && shouldExpandLogs,
                name: step.name,
                actionTargetId: step.action_target_id,
                duration: {
                  id: step.id,
                  status: {
                    key: step.status,
                    statusHumanReadable: step.status_human_readable ?? '',
                  },
                  started_at: step.started_at,
                  completed_at: step.completed_at,
                  created_at: step.created_at,
                  updated_at: step.updated_at,
                },
                status: {
                  key: step.status,
                  statusHumanReadable: step.status_human_readable ?? '',
                  statusReasonHumanReadable:
                    step.status_reason_human_readable ?? '',
                },
                subRows: [],
                disabled: [Pending, Queued, Skipped].includes(step.status),
                fixedLine: {
                  activated: step.status === InProgress,
                  lineBackgroundColor: lineColorByStatus.subRow(step.status)
                    .background,
                  lineHoverColor: lineColorByStatus.subRow(step.status).hover,
                },
                rowType: RowTypes.SubRow,
                resource_id: target.resource_id || 0,
                order: step.order,
              }))

            const targetRow: ProgressViewerTableData = {
              expanded: shouldExpandLogs,
              actionTargetId: target?.current_step?.action_target_id,
              name:
                // TODO: Remove @ts-expect-error once `resource_data` type is updated in SDK
                // @ts-expect-error
                target?.resource_data?.hostname ||
                // @ts-expect-error
                target?.resource_data?.name ||
                'Target Name',
              resourceType: target?.resource_type,
              resource_id: target.resource_id,
              duration: {
                id: target.resource_id,
                status: {
                  key: target.status,
                  statusHumanReadable: target.status_human_readable || '',
                },
                started_at: target.started_at,
                completed_at: target.completed_at,
                created_at: target.created_at,
                updated_at: target.updated_at,
              },
              status: {
                key: target.status,
                statusHumanReadable: target.status_human_readable ?? '',
                statusReasonHumanReadable:
                  target.status_reason_human_readable ?? '',
              },
              subRows: subRowsTargetSteps,
              disabled:
                !!target.status &&
                [Pending, Queued, Skipped].includes(target.status),
              fixedLine: {
                activated: true,
                lineBackgroundColor: getColor('purple.50'),
                lineHoverColor: getColor('purple.50'),
              },
              rowType: RowTypes.Row,
              order: null,
              tableId: openedAction?.id.toString(),
            }

            if (stepsTarget.length === 1) {
              return {
                ...targetRow,
                subRows: [],
                resource_id: subRowsTargetSteps[0].resource_id,
                order: subRowsTargetSteps[0].order,
              }
            }

            return targetRow
          })
        return tableData
      }
      return []
    }, [openedAction])

  const customSubRowInjection = (row: TableRow<ProgressViewerTableData>) => {
    const { resource_id, order } = row.original
    if (resource_id && order) {
      const stepLog = findActionLogStep(resource_id, order)
      return <LoggerUtils text={stepLog?.actionLogOutput} />
    }
    return <div />
  }

  /**
   * Default expansion for the current action data. Its identity is the signal
   * that polling produced rows with different defaults.
   */
  const defaultExpandedRows = useMemo(
    () => getInitiallyExpandedRows(progressViewerTableData),
    [progressViewerTableData]
  )

  /**
   * Kept in state rather than derived on render so manual toggles survive polls.
   */
  const [expansion, setExpansion] = useState<ExpansionState>({
    actionId: openedAction?.id,
    defaultRows: defaultExpandedRows,
    rows: defaultExpandedRows,
  })

  /**
   * Expansion for this render; a different object means polling changed defaults.
   */
  const nextExpansion = resolveExpansion(
    expansion,
    openedAction?.id,
    defaultExpandedRows
  )

  if (nextExpansion !== expansion) {
    // TanStack reads `expanded` during render; an effect would leave new rows
    // collapsed until reload, so apply polling changes in the same commit.
    setExpansion(nextExpansion)
  }

  /**
   * Toggles one row while leaving every other row's expansion untouched.
   *
   * @param rowId - Id of the clicked row in the table's expanded map.
   */
  const toggleExpandedRow = useCallback((rowId: string) => {
    setExpansion((previousExpansion) => {
      const nextExpandedRows = { ...previousExpansion.rows }
      // Only the clicked row changes, so polls cannot undo the other toggles.
      if (nextExpandedRows[rowId]) {
        delete nextExpandedRows[rowId]
      } else {
        nextExpandedRows[rowId] = true
      }
      return { ...previousExpansion, rows: nextExpandedRows }
    })
  }, [])

  const targetColumnName = progressViewerTableData[0]?.resourceType
  const columns: TableColumn<ProgressViewerTableData>[] = [
    {
      accessorKey: 'name',
      header: targetColumnName || 'Target',
      cell: (data) => {
        if (!isDefined(data.getValue()))
          return <TableCellWrapper value={EMPTY_CONTENT} />
        if (data.row.original.rowType !== RowTypes.Row)
          return <TableCellWrapper value={data.getValue() as string} />

        const { resourceType } = data.row.original
        const icon: Icon | undefined =
          isDefined(resourceType) &&
          isObjectKeyValidator(resourceTypeToIcon)(resourceType)
            ? resourceTypeToIcon[resourceType]
            : DEFAULT_TARGET_ICON
        const color: Color =
          isDefined(resourceType) &&
          isObjectKeyValidator(resourceTypeToColor)(resourceType)
            ? resourceTypeToColor[resourceType]
            : DEFAULT_TARGET_COLOR

        return (
          <TableCellWrapper
            iconBackgroundColor={getColor(color)}
            icon={icon}
            value={
              <Tooltip
                title={data.getValue() as string}
                enableOnlyWithEllipsisPoints
              >
                <NavigationLink
                  isExternalUrl={false}
                  to={buildActionTargetResourcePath(
                    openedAction,
                    data.row.original.resourceType!,
                    data.row.original.resource_id!
                  )}
                >
                  {data.getValue() as string}
                </NavigationLink>
              </Tooltip>
            }
          />
        )
      },
    },
    {
      accessorKey: 'duration',
      header: 'Duration',
      cell: (data) =>
        data.row.original.duration ? (
          <Timer
            {...data.row.getValue('duration')}
            status={
              data.row.original.duration.status.key as SdkModels.ActionStatus
            }
          />
        ) : (
          <TableCellWrapper value={EMPTY_CONTENT} />
        ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (data) => {
        const failedStatus = data.table
          .getRowModel()
          .rows.find(
            (row) => row.original.status.key === SdkModels.ActionStatus.Failed
          )

        if (
          failedStatus &&
          data.row.original.status.key === SdkModels.ActionStatus.Pending
        )
          return (
            <Status
              status={SdkModels.ActionStatus.Failed}
              statusHumanReadable={
                failedStatus.original.status.statusHumanReadable as string
              }
              statusReasonHumanReadable={
                failedStatus.original.status.statusReasonHumanReadable as string
              }
            />
          )

        return data.row.original.status ? (
          <Status
            status={data.row.original.status.key as SdkModels.ActionStatus}
            statusHumanReadable={
              data.row.original.status.statusHumanReadable as string
            }
            statusReasonHumanReadable={
              data.row.original.status.statusReasonHumanReadable as string
            }
          />
        ) : (
          <TableCellWrapper value={EMPTY_CONTENT} />
        )
      },
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      accessorKey: 'expanded',
      header: '',
      cell: (data) => {
        if (openedAction?.resource?.id) {
          const {
            rowType,
            subRows,
            status,
            order,
          }: TableRowOriginalProps<ProgressViewerTableData> = data.row.original
          const { Row, SubRow } = RowTypes

          const targetIsWaiting =
            rowType === Row && status.key === SdkModels.ActionStatus.Pending
          const targetWithoutSubRows = rowType === Row && subRows.length === 0
          const showLogButton = targetWithoutSubRows || rowType === SubRow
          const rowIsExpandedDefault = data.row.original.expanded
          const actionTargetId = data.row.original.actionTargetId

          if (rowType === Row && (targetIsWaiting || data.row.getCanExpand())) {
            return (
              <Button
                type="button"
                typeSize="medium"
                icon={data.row.getIsExpanded() ? 'arrowUp' : 'arrowDown'}
                revertOrientation
                buttonType="outlinedAuxiliary"
                onClick={(event) => {
                  event.stopPropagation()
                  toggleExpandedRow(data.row.id)
                }}
                disabled={targetIsWaiting || rowIsExpandedDefault}
                loading={targetIsWaiting}
              >
                STEPS
              </Button>
            )
          } else if (showLogButton) {
            return (
              <Button
                type="button"
                typeSize="medium"
                icon={data.row.getIsExpanded() ? 'arrowUp' : 'arrowDown'}
                onClick={(event) => {
                  event.stopPropagation()
                  if (actionTargetId && order) {
                    handleFetchActionStepLog(actionTargetId, order)
                  }
                  toggleExpandedRow(data.row.id)
                }}
                disabled={
                  !isActionStatusFinished(status.key) || rowIsExpandedDefault
                }
                revertOrientation
              >
                LOG
              </Button>
            )
          }

          return <Fragment />
        }
        return <Fragment />
      },
    },
  ]

  useEffect(() => {
    if (openedAction?.status && !actionStatus) {
      setActionStatus(openedAction?.status)
    }
  }, [setActionStatus, actionStatus, openedAction?.status])

  useEffect(() => {
    if (openedActionStepLog !== null) {
      handleActionLogStorage()
    }
  }, [openedActionStepLog])

  /**
   * "Wow Effect"
   * > "The logs were loaded so fast, it's like they were already there"
   *
   * This useEffect is used to fetch the logs for the target step of finished actions
   * or for the failed steps from all targets.
   *
   * It's called only when the action is finished.
   */
  useEffect(() => {
    const isFinished = isActionStatusFinished(openedAction?.status)

    if (!openedAction || !isFinished) return

    /**
     * The total steps count is the same for all targets
     * So we can use the first target to check if the action is single or multi-step
     */
    const isSingleStep = openedAction.targets?.at(0)?.total_steps === 1

    openedAction.targets
      ?.map((target) => {
        /**
         * For single step actions, fetch the log for the target's first step
         * So whenever the user clicks on the expander button, the LOGS
         * will already be loaded
         */
        if (isSingleStep) return target.steps?.at(0)

        /**
         * For multi-step actions, fetch the logs for the target's failed step
         */
        return target.steps?.find(
          (step) => step.status === SdkModels.ActionStatus.Failed
        )
      })
      .filter(isDefined)
      .forEach((step) => {
        handleFetchActionStepLog(step.action_target_id, step.order)
      })
  }, [openedAction])

  const layout =
    progressViewerTableData && progressViewerTableData[0]?.subRows?.length === 0
      ? undefined
      : 'indented'

  return (
    <FlexContainer>
      <DrawerContainer $active={hasRelatedActions}>
        <Table<ProgressViewerTableData>
          isLoading={!openedAction}
          loadingTableCells={loadingTableCells.progress_viewer_table}
          isEmpty={!progressViewerTableData?.length}
          emptyData={{
            image: EMPTY_ACTIONS,
            message: 'You have no action at this time.',
          }}
          columns={columns}
          data={progressViewerTableData || []}
          hoverColor={currentRoute().background}
          layout={layout}
          customSubRowInjection={customSubRowInjection}
          state={{ expanded: expansion.rows }}
        />
      </DrawerContainer>
      <ProgressViewerDrawer
        active={hasRelatedActions}
        actionData={openedAction}
      />
    </FlexContainer>
  )
}

export { ProgressViewerTable, Timer }
