import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { Row, Column, RowOriginalProps } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import ProgressViewerDrawer from './ProgressViewerDrawer'
import { FlexContainer, DrawerContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Status from 'src/components/Status'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import TimerCounter from 'src/components/TimerCounter'
import { getImageAssetURLFor } from 'src/helpers/assets'
import currentRoute from 'src/helpers/currentRoute'
import { getColor } from 'src/helpers/theme'
import { useLog } from 'src/redux/log'
import useActions from 'src/services/hooks/action'
import LoggerUtils from 'src/utils/LoggerUtils'

const EMPTY_ACTIONS = getImageAssetURLFor('services_module.svg')

interface ProgressViewerTableProps {
  actionId: string
}

enum RowTypes {
  Row = 'row',
  SubRow = 'subrow',
}

interface ProgressViewerTableData {
  name: string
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
  status: {
    key: SdkModels.ActionStatus | undefined
    statusHumanReadable: string | undefined
  }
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
  tableId?: string
}

interface ActionLog {
  actionLogActionId: number
  actionServerId: number
  actionStepOrder: number
  actionLogOutput: string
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
          background: getColor('tailwind.red.100'),
          hover: getColor('tailwind.red.200'),
        }
      case SdkModels.ActionStatus.Queued:
      case SdkModels.ActionStatus.InProgress:
        return {
          background: getColor('tailwind.blue.100'),
          hover: getColor('tailwind.blue.300'),
        }
      case SdkModels.ActionStatus.Completed:
        return {
          background: 'transparent',
          hover: getColor('tailwind.green.100'),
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
          hover: getColor('tailwind.red.100'),
        }
      case SdkModels.ActionStatus.Queued:
      case SdkModels.ActionStatus.InProgress:
        return {
          background: getColor('tailwind.blue.100'),
          hover: getColor('tailwind.blue.300'),
        }
      case SdkModels.ActionStatus.Completed:
        return {
          background: 'transparent',
          hover: getColor('tailwind.green.100'),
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

export const counterComponent = (
  actionStep: SdkModels.ActionStep | SdkModels.Action
) => {
  const { Failed, Pending, Completed, InProgress } = SdkModels.ActionStatus
  const resetTimer = [
    Pending,
  ].includes(actionStep.status)
  const stopTimer = [
    Failed,
    Completed,
  ].includes(actionStep.status)
  const startTimer = [
    InProgress,
  ].includes(actionStep.status)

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

const ProgressViewerTable = ({ actionId }: ProgressViewerTableProps) => {
  const [
    actionLogStorage,
    setActionLogStorage,
  ] = useState<ActionLog[]>([])
  const [
    actionStatus,
    setActionStatus,
  ] = useState<SdkModels.ActionStatus>()

  const { openedAction } = useActions(actionId)

  const hasRelatedActions =
    !!openedAction?.parent || openedAction?.children.length > 0

  const { openedActionStepLog, fetchActionStepLog, resetOpenedActionStepLog } =
    useLog()
  const findActionLogStep = useCallback(
    (serverId: number, stepOrder: number): ActionLog | null => {
      const actionLog = actionLogStorage.find(
        ({ actionServerId, actionStepOrder, actionLogActionId }) => {
          return (
            actionServerId === serverId &&
            actionStepOrder === stepOrder &&
            actionLogActionId === Number(actionId)
          )
        }
      )

      return actionLog || null
    },
    [
      actionLogStorage,
      actionId,
    ]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleFetchActionStepLog = (
    serverId: number,
    actionStepOrder: number
  ): void => {
    const actionLogStep: ActionLog | null = findActionLogStep(
      serverId,
      actionStepOrder
    )
    if (actionLogStep === null && !openedActionStepLog.loading) {
      fetchActionStepLog(parseInt(actionId), serverId, actionStepOrder)
    }
  }

  const handleActionLogStorage = () => {
    if (openedActionStepLog.data) {
      const { server, step } = openedActionStepLog.data

      setActionLogStorage((actionLogStorage: ActionLog[]) => {
        if (server?.id && step?.order) {
          return [
            ...actionLogStorage,
            {
              actionLogActionId: Number(actionId),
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

  const progressViewerTableData: ProgressViewerTableData[] | undefined =
    useMemo(() => {
      if (openedAction !== null && Array.isArray(openedAction?.servers)) {
        const servers = openedAction?.servers
        const hasOneServer = servers?.length === 1

        const tableData: ProgressViewerTableData[] | undefined = servers?.map(
          (server: SdkModels.ServerAction) => {
            const stepsServer: SdkModels.ActionStep[] = server.steps || []
            const { Pending, InProgress, Failed, Queued } =
              SdkModels.ActionStatus

            const subRowsStepsServer: ProgressViewerTableData[] =
              stepsServer.map((step) => {
                return {
                  name: step.name,
                  duration: {
                    id: step.id,
                    status: {
                      key: step.status,
                      statusHumanReadable: step.status_human_readable || '',
                    },
                    started_at: step.started_at,
                    completed_at: step.completed_at,
                    created_at: step.created_at,
                    updated_at: step.updated_at,
                  },
                  status: {
                    key: step.status,
                    statusHumanReadable: step.status_human_readable || '',
                  },
                  subRows: [],
                  disabled: step.status === Pending || step.status === Queued,
                  fixedLine: {
                    activated: step.status === InProgress,
                    lineBackgroundColor: lineColorByStatus.subRow(step.status)
                      .background,
                    lineHoverColor: lineColorByStatus.subRow(step.status).hover,
                  },
                  rowType: RowTypes.SubRow,
                  server_id: server.server_id || 0,
                  order: step.order,
                }
              })

            const hasManyStep = stepsServer.length > 1
            const noPending = server.status !== Pending

            const isExpandedDefault = hasOneServer && hasManyStep && noPending

            const serverRow: ProgressViewerTableData = {
              expanded: isExpandedDefault,
              name: server?.server_data?.hostname ?? 'Server Name',
              duration: {
                id: server.server_id,
                status: {
                  key: server.status,
                  statusHumanReadable: server.status_human_readable || '',
                },
                started_at: server.started_at,
                completed_at: server.completed_at,
                created_at: server.created_at,
                updated_at: server.updated_at,
              },
              status: {
                key: server.status,
                statusHumanReadable: server.status_human_readable || '',
              },
              subRows: subRowsStepsServer,
              disabled: server.status === Pending || server.status === Queued,
              fixedLine: {
                activated:
                  server.status === Failed || server.status === InProgress,
                lineBackgroundColor: lineColorByStatus.row(
                  server.status || Pending
                ).background,
                lineHoverColor: lineColorByStatus.row(server.status || Pending)
                  .hover,
              },
              rowType: RowTypes.Row,
              server_id: null,
              order: null,
              tableId: actionId,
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
    }, [
      openedAction,
    ])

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
      Cell: (data) => {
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

          return <CellWrapper value={data.value} />
        }
        return <CellWrapper value={'-'} />
      },
    },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: (data) => {
        return data.row.values?.duration ? (
          counterComponent({
            ...data.row.values.duration,
            status: data.row.values.duration.status.key,
          })
        ) : (
          <CellWrapper value={'-'} />
        )
      },
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: (data) => {
        const failedStatus = data.rows.find(
          ({ values }) => values.status.key === SdkModels.ActionStatus.Failed
        )

        if (
          failedStatus &&
          data.row.values.status.key === SdkModels.ActionStatus.Pending
        )
          return (
            <Status
              status={SdkModels.ActionStatus.Failed}
              statusHumanReadable={
                failedStatus.values.status.statusHumanReadable
              }
            />
          )

        return data.row.values?.status ? (
          <Status
            status={data.row.values.status.key}
            statusHumanReadable={data.row.values.status.statusHumanReadable}
          />
        ) : (
          <CellWrapper value={'-'} />
        )
      },
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      accessor: 'expanded',
      Header: '',
      Cell: (data) => {
        if (openedAction?.resource?.id) {
          const {
            rowType,
            subRows,
            status,
            server_id,
            order,
          }: RowOriginalProps<ProgressViewerTableData> = data.row.original
          const { Pending, InProgress } = SdkModels.ActionStatus
          const { Row, SubRow } = RowTypes

          const serverIsWaiting = rowType === Row && status.key === Pending
          const serverWithoutSubRows = rowType === Row && subRows.length === 0
          const showLogButton = serverWithoutSubRows || rowType === SubRow
          const rowIsExpanded = data.row.original.expanded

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
            const disabledButton =
              status.key === Pending || status.key === InProgress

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
  }, [
    setActionStatus,
    actionStatus,
    openedAction?.status,
  ])

  useEffect(() => {
    if (openedActionStepLog.data !== null) {
      handleActionLogStorage()
    }

    return () => {
      resetOpenedActionStepLog()
    }
  }, [
    openedActionStepLog.data,
  ])

  const layout =
    progressViewerTableData && progressViewerTableData[0]?.subRows?.length === 0
      ? 'default'
      : 'indented'

  return (
    <FlexContainer>
      <DrawerContainer active={hasRelatedActions}>
        <TableWrapper
          isLoading={!openedAction}
          loadingTableCells={loadingTableCells.progress_viewer_table}
          isEmpty={!progressViewerTableData?.length}
          emptyData={{
            image: EMPTY_ACTIONS,
            message: 'You have no action at this time.',
          }}
        >
          <Table<ProgressViewerTableData>
            columns={columns}
            data={progressViewerTableData || []}
            hoverColor={currentRoute().background}
            layout={layout}
            customSubRowInjection={customSubRowInjection}
          />
        </TableWrapper>
      </DrawerContainer>
      <ProgressViewerDrawer
        active={hasRelatedActions}
        actionData={openedAction}
      />
    </FlexContainer>
  )
}

export default ProgressViewerTable
