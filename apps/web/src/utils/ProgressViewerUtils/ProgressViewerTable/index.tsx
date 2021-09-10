import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Cell, Row, Column, RowOriginalProps } from 'react-table'

import currentRoute from 'src/helpers/currentRoute'
import { getColor } from 'src/helpers/theme'
import iconLoader from 'src/helpers/iconLoader'

import { useActions } from 'src/app/redux/actions'
import { useLog } from 'src/redux/log'

import Button, { ButtonType } from 'src/components/Button'
import CellWrapper from 'src/components/Table/CellWrapper'
import Table from 'src/components/Table'
import TimerCounter from 'src/components/TimerCounter'

import TableWrapper from 'src/common/TableWrapper'

import LoggerUtils from 'src/utils/LoggerUtils'

import { getImageAssetURLFor } from 'src/helpers/assets'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import ProgressViewerDrawer from './ProgressViewerDrawer'

import {
  FlexContainer,
  DrawerContainer,
  StatusContent,
  IconContent,
} from './styled'

const EMPTY_ACTIONS = getImageAssetURLFor('services_module.svg')

interface ProgressViewerTableProps {
  actionId: number
}

enum RowTypes {
  Row = 'row',
  SubRow = 'subrow',
}

interface ProgressViewerTableData {
  name: string
  duration: {
    id: number | undefined
    status: SdkModels.ActionStatus | undefined
    started_at: string | null | undefined
    completed_at: string | null | undefined
    created_at: string | undefined
    updated_at: string | undefined
  }
  status: SdkModels.ActionStatus | undefined
  server_id: number | null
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
}

interface Action extends SdkModels.Action {
  resource: SdkModels.Resource
}

interface ActionLog {
  actionServerId: number
  actionStepOrder: number
  actionLogOutput: string
}

const ICON_STATUS_COLOR = {
  [SdkModels.ActionStatus.Completed]: {
    status: SdkModels.ActionStatus.Completed,
    icon: 'checkCircle',
    label: 'Success',
    color: getColor('success50'),
  },
  [SdkModels.ActionStatus.Failed]: {
    status: SdkModels.ActionStatus.Failed,
    icon: 'error',
    label: 'Failed',
    color: getColor('failed50'),
  },
  [SdkModels.ActionStatus.Pending]: {
    status: SdkModels.ActionStatus.Pending,
    icon: 'snooze',
    label: 'Waiting',
    color: getColor('gray50'),
  },
  [SdkModels.ActionStatus.InProgress]: {
    status: SdkModels.ActionStatus.InProgress,
    icon: 'lens',
    label: 'In progress',
    color: getColor('progress50'),
  },
}

const LINE_COLOR_BY_STATUS = {
  row: {
    [SdkModels.ActionStatus.Pending]: {
      background: 'transparent',
      hover: 'transparent',
    },
    [SdkModels.ActionStatus.Failed]: {
      background: getColor('failed10'),
      hover: getColor('failed40'),
    },
    [SdkModels.ActionStatus.InProgress]: {
      background: getColor('progress10'),
      hover: getColor('progress40'),
    },
    [SdkModels.ActionStatus.Completed]: {
      background: 'transparent',
      hover: getColor('success10'),
    },
  },
  subRow: {
    [SdkModels.ActionStatus.Pending]: {
      background: 'transparent',
      hover: 'transparent',
    },
    [SdkModels.ActionStatus.Failed]: {
      background: 'transparent',
      hover: getColor('failed10'),
    },
    [SdkModels.ActionStatus.InProgress]: {
      background: getColor('progress10'),
      hover: getColor('progress40'),
    },
    [SdkModels.ActionStatus.Completed]: {
      background: 'transparent',
      hover: getColor('success10'),
    },
  },
}

const handleStatusContent = (status: SdkModels.ActionStatus) => {
  const { icon, color, label } = ICON_STATUS_COLOR[status]

  return (
    <StatusContent>
      <IconContent>{iconLoader(icon, 13, color)}</IconContent>
      <span>{label}</span>
    </StatusContent>
  )
}

const counterComponent = (actionStep: SdkModels.ActionStep) => {
  const { Failed, Pending, Completed, InProgress } = SdkModels.ActionStatus
  const resetTimer = [Pending].includes(actionStep.status)
  const stopTimer = [Failed, Completed].includes(actionStep.status)
  const startTimer = [InProgress].includes(actionStep.status)

  return (
    <TimerCounter
      key={`timer${actionStep.id}`}
      timerStartDate={actionStep.started_at}
      timerFinalDate={actionStep.completed_at}
      resetTimer={resetTimer}
      stopTimer={stopTimer}
      startTimer={startTimer}
    />
  )
}

const inProcessAction = (
  oldStatus: SdkModels.ActionStatus,
  newStatus: SdkModels.ActionStatus
) => {
  const { Pending, InProgress, Completed, Failed } = SdkModels.ActionStatus

  const inProcess = [Pending, InProgress].includes(oldStatus)
  const isFinished = [Completed, Failed].includes(newStatus)

  return inProcess && isFinished
}

const ProgressViewerTable = ({ actionId }: ProgressViewerTableProps) => {
  const [actionLogStorage, setActionLogStorage] = useState<ActionLog[]>([])
  const [actionStatus, setActionStatus] = useState<SdkModels.ActionStatus>()

  const { openedAction } = useActions()

  const {
    openedActionStepLog,
    fetchActionStepLog,
    resetOpenedActionStepLog,
  } = useLog()

  const openedActionData: Action | null = openedAction.data

  const findActionLogStep = useCallback(
    (serverId: number, stepOrder: number): ActionLog | null => {
      const actionLog = actionLogStorage.find(
        ({ actionServerId, actionStepOrder }) => {
          return actionServerId === serverId && actionStepOrder === stepOrder
        }
      )

      return actionLog || null
    },
    [actionLogStorage]
  )

  const handleFetchActionStepLog = (
    serverId: number,
    actionStepOrder: number
  ): void => {
    const actionLogStep: ActionLog | null = findActionLogStep(
      serverId,
      actionStepOrder
    )
    if (actionLogStep === null && !openedActionStepLog.loading) {
      fetchActionStepLog(actionId, serverId, actionStepOrder)
    }
  }

  const handleActionLogStorage = () => {
    if (openedActionStepLog.data) {
      const { server, step }: SdkModels.ActionStepLog = openedActionStepLog.data

      setActionLogStorage((actionLogStorage: ActionLog[]) => {
        if (server?.id && step?.order) {
          return [
            ...actionLogStorage,
            {
              actionServerId: server.id,
              actionStepOrder: step.order,
              actionLogOutput: step?.output || '',
            },
          ]
        }
        return actionLogStorage
      })
    }
  }

  const showRecentActions = useMemo(() => {
    if (openedActionData?.status && actionStatus) {
      const inProcess = inProcessAction(actionStatus, openedActionData.status)
      return inProcess
    }
    return false
  }, [openedActionData?.status, actionStatus])

  const progressViewerTableData: ProgressViewerTableData[] = useMemo(() => {
    if (openedActionData !== null && Array.isArray(openedActionData.servers)) {
      const servers: SdkModels.ServerAction[] = openedActionData.servers
      const hasOneServer = servers.length === 1

      const tableData: ProgressViewerTableData[] = servers.map(
        (server: SdkModels.ServerAction) => {
          const stepsServer: SdkModels.ActionStep[] = server.steps || []
          const { Pending, InProgress, Failed } = SdkModels.ActionStatus

          const subRowsStepsServer: ProgressViewerTableData[] = stepsServer.map(
            (step) => {
              return {
                name: step.name,
                duration: {
                  id: step.id,
                  status: step.status,
                  started_at: step.started_at,
                  completed_at: step.completed_at,
                  created_at: step.created_at,
                  updated_at: step.updated_at,
                },
                status: step.status,
                subRows: [],
                disabled: step.status === Pending,
                fixedLine: {
                  activated: step.status === InProgress,
                  lineBackgroundColor:
                    LINE_COLOR_BY_STATUS.subRow[step.status].background,
                  lineHoverColor:
                    LINE_COLOR_BY_STATUS.subRow[step.status].hover,
                },
                rowType: RowTypes.SubRow,
                server_id: server.server_id || 0,
                order: step.order,
              }
            }
          )

          const hasManyStep = stepsServer.length > 1
          const noPending = server.status !== Pending

          const isExpandedDefault = hasOneServer && hasManyStep && noPending

          const serverRow: ProgressViewerTableData = {
            expanded: isExpandedDefault,
            name: `${server?.server_name}`,
            duration: {
              id: server.server_id,
              status: server.status,
              started_at: server.started_at,
              completed_at: server.completed_at,
              created_at: server.created_at,
              updated_at: server.updated_at,
            },
            status: server.status,
            subRows: subRowsStepsServer,
            disabled: server.status === Pending,
            fixedLine: {
              activated:
                server.status === Failed || server.status === InProgress,
              lineBackgroundColor:
                LINE_COLOR_BY_STATUS.row[server.status || Pending].background,
              lineHoverColor:
                LINE_COLOR_BY_STATUS.row[server.status || Pending].hover,
            },
            rowType: RowTypes.Row,
            server_id: null,
            order: null,
          }

          if (stepsServer.length === 1) {
            return {
              ...serverRow,
              subRows: [],
              server_id: subRowsStepsServer[0].server_id,
              order: subRowsStepsServer[0].order,
            }
          }

          return serverRow
        }
      )
      return tableData
    }
    return []
  }, [openedActionData])

  const customSubRowInjection = (row: Row<ProgressViewerTableData>) => {
    const { server_id, order } = row.original
    if (server_id && order) {
      const stepLog: ActionLog | null = findActionLogStep(server_id, order)
      const logOutput = stepLog !== null ? stepLog.actionLogOutput : ''
      return <LoggerUtils text={logOutput} />
    }
    return <div />
  }

  const columns: Column<ProgressViewerTableData>[] = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data: Cell<ProgressViewerTableData>) => {
        if (data.value) {
          if (data.row.original.rowType === RowTypes.Row) {
            return (
              <CellWrapper
                iconBackgroundColor={getColor('server')}
                icon="server"
                value={data.value}
              />
            )
          }
          return data.value
        }
        return '—'
      },
    },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: (data: Cell<ProgressViewerTableData>) => {
        return data.row.values?.duration
          ? counterComponent(data.row.values.duration)
          : '—'
      },
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: (data: Cell<ProgressViewerTableData>) => {
        return data.row.values?.status
          ? handleStatusContent(data.row.values.status)
          : '—'
      },
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      Header: '',
      Cell: (data: Cell<ProgressViewerTableData>) => {
        if (openedActionData?.resource?.id) {
          const {
            rowType,
            subRows,
            status,
            server_id,
            order,
          }: RowOriginalProps<ProgressViewerTableData> = data.row.original
          const { Pending, InProgress } = SdkModels.ActionStatus
          const { Row, SubRow } = RowTypes

          const serverIsWaiting = rowType === Row && status === Pending
          const serverWithoutSubRows = rowType === Row && subRows.length === 0
          const showLogButton = serverWithoutSubRows || rowType === SubRow
          const rowIsExpanded = data.row.original.expanded

          // Use the row.canExpand and row.getToggleRowExpandedProps prop getter
          // to build the toggle for expanding a row
          if (serverIsWaiting || data.row.canExpand) {
            return (
              <Button
                type="button"
                typeSize="medium"
                icon={data.row.isExpanded ? 'upArrow' : 'downArrow'}
                revertOrientation
                buttonType={ButtonType.OutlinedAuxiliary}
                onClick={() => {
                  data.row.toggleRowExpanded()
                }}
                disabled={serverIsWaiting || rowIsExpanded}
                loading={serverIsWaiting}
              >
                STEPS
              </Button>
            )
          } else if (showLogButton) {
            const disabledButton = status === Pending || status === InProgress

            return (
              <Button
                type="button"
                typeSize="medium"
                icon={data.row.isExpanded ? 'upArrow' : 'downArrow'}
                onClick={() => {
                  if (server_id && order) {
                    handleFetchActionStepLog(server_id, order)
                  }
                  data.row.toggleRowExpanded()
                }}
                disabled={disabledButton || rowIsExpanded}
                revertOrientation
              >
                LOG
              </Button>
            )
          }

          return null
        }
        return null
      },
    },
  ]

  useEffect(() => {
    if (openedActionData?.status && !actionStatus) {
      setActionStatus(openedActionData.status)
    }
  }, [openedActionData?.status])

  useEffect(() => {
    if (openedActionStepLog.data !== null) {
      handleActionLogStorage()
    }

    return () => {
      resetOpenedActionStepLog()
    }
  }, [openedActionStepLog.data])

  return (
    <FlexContainer>
      <DrawerContainer active={showRecentActions}>
        <TableWrapper
          isLoading={openedActionData === null}
          loadingTableCells={loadingTableCells.progress_viewer_table}
          isEmpty={!progressViewerTableData.length}
          emptyData={{
            image: EMPTY_ACTIONS,
            message: 'You have no action at this time.',
          }}
        >
          <Table<ProgressViewerTableData>
            columns={columns}
            data={progressViewerTableData}
            hoverColor={currentRoute().background}
            layout={
              progressViewerTableData[0]?.subRows?.length === 0
                ? 'default'
                : 'indented'
            }
            customSubRowInjection={customSubRowInjection}
          />
        </TableWrapper>
      </DrawerContainer>
      <ProgressViewerDrawer active={showRecentActions} />
    </FlexContainer>
  )
}

export default ProgressViewerTable
