import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'
import { Cell, Row, Column, RowOriginalProps } from 'react-table'

import currentRoute from 'src/helpers/currentRoute'
import { getColor } from 'src/helpers/theme'
import iconLoader from 'src/helpers/iconLoader'

import { useActions } from 'src/app/redux/actions'
import { useLog } from 'src/redux/log'

import Button, { ButtonType } from 'src/components/Button'
import CellWrapper from 'src/components/Table/CellWrapper'
import Table from 'src/components/Table'
import LoggerUtils from '../LoggerUtils'
import ProgressViewerHeader, {
  ProgressViewerHeaderData,
} from 'src/components/ProgressViewerHeader'
import TimerCounter from 'src/components/TimerCounter'
import { StatusContent, IconContent } from './styled'

interface ProgressViewerUtilsProps {
  /**
   * The actionId property is reported in two ways:
   * Directly on the component and by the routing component
   */
  actionId: string | number
}

enum RowTypes {
  Row = 'row',
  SubRow = 'subrow',
}

interface ProgressViewerUtilsData {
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
  subRows: ProgressViewerUtilsData[]
  expanded?: boolean
}

interface Resource extends SdkModels.Resource {
  data: {
    name?: string
  }
}

interface Action extends SdkModels.Action {
  resource: Resource
}

interface ActionLog {
  actionServerId: number
  actionStepOrder: number
  actionLogOutput: string
}

const MODULE_ICONS = {
  [SdkModels.ResourceType.Application]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications'),
  },
  [SdkModels.ResourceType.Deployment]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications'),
  },
  [SdkModels.ResourceType.SslCertificate]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications'),
  },
  [SdkModels.ResourceType.Cronjob]: {
    iconName: 'alarmOn',
    bgColorIcon: getColor('cronJob'),
  },
  [SdkModels.ResourceType.Daemon]: {
    iconName: 'eye2Line',
    bgColorIcon: getColor('daemon'),
  },
  [SdkModels.ResourceType.NetworkRule]: {
    iconName: 'security',
    bgColorIcon: getColor('network'),
  },
  [SdkModels.ResourceType.Server]: {
    iconName: 'server',
    bgColorIcon: getColor('server'),
  },
  [SdkModels.ResourceType.Service]: {
    iconName: 'fillGearFill',
    bgColorIcon: getColor('service'),
  },
  [SdkModels.ResourceType.SshKey]: {
    iconName: 'key',
    bgColorIcon: getColor('sshKey'),
  },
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

const getModuleIcon = (resourceType: SdkModels.ResourceType | undefined) => {
  if (resourceType) {
    return MODULE_ICONS[resourceType]
  }
  return MODULE_ICONS.application
}

const ProgressViewerUtils = (props: ProgressViewerUtilsProps) => {
  const [actionLogStorage, setActionLogStorage] = useState<ActionLog[]>([])

  const actionId: number = Number(props.actionId)

  const {
    openedAction,
    startPollingOpenedAction,
    stopPollingOpenedAction,
  } = useActions()

  const {
    openedActionStepLog,
    fetchActionStepLog,
    resetOpenedActionStepLog,
  } = useLog()

  const openedActionData: Action = openedAction.data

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

  const handleActionLogStorage = useCallback((): void => {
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
  }, [openedActionStepLog.data])

  const startedAt: string = useMemo(() => {
    if (openedActionData?.started_at) {
      return moment(openedActionData.started_at).format(
        'MMMM DD, YYYY, HH:mm:ss'
      )
    }
    return ''
  }, [openedActionData?.started_at])

  const progressViewerHeaderData: ProgressViewerHeaderData = {
    actionName: openedActionData?.type_human_readable || '',
    moduleName: openedActionData?.resource?.type_human_readable || '',
    moduleIcon: getModuleIcon(openedActionData?.resource?.type),
    registeredModuleName: openedActionData?.resource?.data?.name || '',
    showModuleSubDescription: false,
    environmentName: openedActionData?.environment?.name || '',
    status: openedActionData?.status || SdkModels.ActionStatus.Pending,
    startedAt,
    triggeredBy: openedActionData?.triggered_by_user?.name || '',
    successCounter: openedActionData?.summary?.servers.completed || 0,
    failedCounter: openedActionData?.summary?.servers.failed || 0,
    isLoading: openedActionData === null,
  }

  const progressViewerTableData: ProgressViewerUtilsData[] = useMemo(() => {
    if (openedActionData !== null && Array.isArray(openedActionData.servers)) {
      const servers: SdkModels.ServerAction[] = openedActionData.servers
      const hasOneServer = servers.length === 1

      const tableData: ProgressViewerUtilsData[] = servers.map(
        (server: SdkModels.ServerAction) => {
          const stepsServer: SdkModels.ActionStep[] = server.steps || []
          const { Pending, Failed, InProgress } = SdkModels.ActionStatus

          const subRowsStepsServer: ProgressViewerUtilsData[] = stepsServer.map(
            (step) => ({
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
                lineHoverColor: LINE_COLOR_BY_STATUS.subRow[step.status].hover,
              },
              rowType: RowTypes.SubRow,
              server_id: server.server_id || 0,
              order: step.order,
            })
          )

          const serverRow: ProgressViewerUtilsData = {
            expanded: hasOneServer && server.status !== Pending,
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

  const customSubRowInjection = (row: Row<ProgressViewerUtilsData>) => {
    const { server_id, order } = row.original
    if (server_id && order) {
      const stepLog: ActionLog | null = findActionLogStep(server_id, order)
      const logOutput = stepLog !== null ? stepLog.actionLogOutput : ''
      return <LoggerUtils text={logOutput} />
    }
    return <div />
  }

  const columns: Column<ProgressViewerUtilsData>[] = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: (data: Cell<ProgressViewerUtilsData>) => {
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
      Cell: (data: Cell<ProgressViewerUtilsData>) => {
        return data.row.values?.duration
          ? counterComponent(data.row.values.duration)
          : '—'
      },
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: (data: Cell<ProgressViewerUtilsData>) => {
        return data.row.values?.status
          ? handleStatusContent(data.row.values.status)
          : '—'
      },
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      Header: '',
      Cell: (data: Cell<ProgressViewerUtilsData>) => {
        if (openedActionData?.resource?.id) {
          const {
            rowType,
            subRows,
            status,
            server_id,
            order,
          }: RowOriginalProps<ProgressViewerUtilsData> = data.row.original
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
    if (openedActionStepLog.data !== null) {
      handleActionLogStorage()
    }
  }, [openedActionStepLog.data])

  useEffect(() => {
    startPollingOpenedAction(actionId)

    return () => {
      stopPollingOpenedAction()
      resetOpenedActionStepLog()
    }
  }, [])

  return (
    <Fragment>
      <ProgressViewerHeader
        actionName={progressViewerHeaderData.actionName}
        moduleName={progressViewerHeaderData.moduleName}
        moduleIcon={progressViewerHeaderData.moduleIcon}
        registeredModuleName={progressViewerHeaderData.registeredModuleName}
        showModuleSubDescription={
          progressViewerHeaderData.showModuleSubDescription
        }
        environmentName={progressViewerHeaderData.environmentName}
        status={progressViewerHeaderData.status}
        startedAt={progressViewerHeaderData.startedAt}
        triggeredBy={progressViewerHeaderData.triggeredBy}
        successCounter={progressViewerHeaderData.successCounter}
        failedCounter={progressViewerHeaderData.failedCounter}
        isLoading={progressViewerHeaderData.isLoading}
      />
      <Table<ProgressViewerUtilsData>
        columns={columns}
        data={progressViewerTableData}
        hoverColor={currentRoute().background}
        loading={!openedActionData}
        emptyTableMessage="You have no action at this time."
        customSubRowInjection={customSubRowInjection}
        buttonLoadingEffect
      />
    </Fragment>
  )
}

export default ProgressViewerUtils
