import React, { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'
import { useParams } from '@reach/router'

import currentRoute from '../../app/helpers/currentRoute'
import { getColor } from '../../app/helpers/theme'
import iconLoader from '../../helpers/iconLoader'

import { useActions } from '../../app/redux/actions'
import { useLog } from '../../redux/log'

import Button, { ButtonType } from '../../components/Button'
import FirstCell from '../../app/components/core/ListTable/FirstCell'
import ListTable from '../../app/components/core/ListTable'
import LoggerUtils from '../LoggerUtils'
import ProgressViewerHeader, { ProgressViewerHeaderData } from '../../components/ProgressViewerHeader'
import TimerCounter from '../../components/TimerCounter'

import {
  StatusContent,
  IconContent
} from './styled'

enum RowTypes {
  Row = "row",
  SubRow = "subrow"
}

interface TableData {
  name: string;
  duration: {
    id: number | undefined;
    status: SdkModels.ActionStatus | undefined;
    started_at: string | null | undefined;
    completed_at: string | null | undefined;
    created_at: string | undefined;
    updated_at: string | undefined;
  };
  status: SdkModels.ActionStatus | undefined;
  server_id: number;
  order: number;
  disabled: boolean;
  fixedLine?: {
    activated: boolean;
    lineBackgroundColor: string;
    lineHoverColor: string
  };
  rowType: RowTypes;
  subRows: TableData[];
}

interface Resource extends SdkModels.Resource {
  data: {
    name?: string;
  };
}

interface Action extends SdkModels.Action {
  resource: Resource;
}

interface ProgressViewerUtilsData {
  actionId?: number;
}

interface ActionLog {
  actionServerId: number;
  actionStepOrder: number;
  actionLogOutput: string;
}

const MODULE_ICONS = {
  [SdkModels.ResourceType.Application]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications')
  },
  [SdkModels.ResourceType.Cronjob]: {
    iconName: 'alarmOn',
    bgColorIcon: getColor('cronJob')
  },
  [SdkModels.ResourceType.Deployment]: {
    iconName: 'devices',
    bgColorIcon: getColor('applications')
  },
  [SdkModels.ResourceType.Daemon]: {
    iconName: 'eye2Line',
    bgColorIcon: getColor('daemon')
  },
  [SdkModels.ResourceType.NetworkRule]: {
    iconName: 'security',
    bgColorIcon: getColor('network')
  },
  [SdkModels.ResourceType.Server]: {
    iconName: 'server',
    bgColorIcon: getColor('server')
  },
  [SdkModels.ResourceType.Service]: {
    iconName: 'fillGearFill',
    bgColorIcon: getColor('service')
  },
  [SdkModels.ResourceType.SshKey]: {
    iconName: 'key',
    bgColorIcon: getColor('sshKey')
  },
  [SdkModels.ResourceType.SslCertificate]: {
    iconName: 'key',
    bgColorIcon: getColor('sshKey')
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
    [SdkModels.ActionStatus.Pending]: { background: 'transparent', hover: 'transparent' },
    [SdkModels.ActionStatus.Failed]: { background: getColor('failed10'), hover: getColor('failed40') },
    [SdkModels.ActionStatus.InProgress]: { background: getColor('progress10'), hover: getColor('progress40') },
    [SdkModels.ActionStatus.Completed]: { background: 'transparent', hover: getColor('success10') },
  },
  subRow: {
    [SdkModels.ActionStatus.Pending]: { background: 'transparent', hover: 'transparent' },
    [SdkModels.ActionStatus.Failed]: { background: 'transparent', hover: getColor('failed10') },
    [SdkModels.ActionStatus.InProgress]: { background: getColor('progress10'), hover: getColor('progress40') },
    [SdkModels.ActionStatus.Completed]: { background: 'transparent', hover: getColor('success10') },
  }
}

const counterComponent = (actionStep: SdkModels.ActionStep) => {
  const resetTimer = [SdkModels.ActionStatus.Failed, SdkModels.ActionStatus.Pending].includes(actionStep.status)
  const stopTimer = [SdkModels.ActionStatus.Completed].includes(actionStep.status)
  const startTimer = [SdkModels.ActionStatus.InProgress].includes(actionStep.status)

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

const handleStatusContent = (status: SdkModels.ActionStatus) => {
  const { icon, color, label } = ICON_STATUS_COLOR[status]

  return (
    <StatusContent>
      <IconContent>
        {iconLoader(icon, 13, color)}
      </IconContent>
      <span>{label}</span>
    </StatusContent>
  )
}

const ProgressViewerUtils = (props: ProgressViewerUtilsData) => {
  const [tableData, setTableData] = useState<TableData[]>([])
  const [loadingData, setLoadingData] = useState<boolean>(true)
  const [actionLogStorage, setActionLogStorage] = useState<ActionLog[]>([])

  const params = useParams()
  const actionId = props?.actionId || params?.actionId

  const {
    openedAction,
    startPollingOpenedAction,
    stopPollingOpenedAction,
    resetOpenedAction
  } = useActions()

  const {
    openedActionStepLog,
    fetchActionStepLog,
    resetOpenedActionStepLog,
  } = useLog()

  const openedActionData: Action = openedAction.data

  const findActionLogStep = useCallback((serverId: number, stepOrder: number): ActionLog | null => {
    const actionLog = actionLogStorage.find(({ actionServerId, actionStepOrder }) => {
      return (actionServerId === serverId) && (actionStepOrder === stepOrder)
    })

    return actionLog || null
  }, [actionLogStorage])

  const handleFetchActionStepLog = (serverId: number, actionStepOrder: number): void => {
    const actionLogStep: ActionLog | null = findActionLogStep(serverId, actionStepOrder)
    if (actionLogStep === null) {
      fetchActionStepLog(actionId, serverId, actionStepOrder)
    }
  }

  const handleActionLogStorage = useCallback((): void => {
    if (openedActionStepLog.data) {
      const { server, step }: SdkModels.ActionStepLog = openedActionStepLog.data

      setActionLogStorage((actionLogStorage: ActionLog[]) => {
        if (server?.id && step?.order && step?.output) {
          return [
            ...actionLogStorage,
            {
              actionServerId: server.id,
              actionStepOrder: step?.order,
              actionLogOutput: step?.output
            }
          ]
        }
        return actionLogStorage
      })
    }
  }, [openedActionStepLog.data])

  const startedAt: string = useMemo(() => {
    if (openedActionData?.started_at) {
      return moment(openedActionData.started_at).format('MMMM DD, YYYY, HH:mm:ss')
    }
    return ''
  }, [openedActionData?.started_at])

  const progressViewerHeaderData: ProgressViewerHeaderData = {
    actionName: (openedActionData?.type_human_readable || ''),
    moduleName: (openedActionData?.resource.type_human_readable || ''),
    moduleIcon: MODULE_ICONS[openedActionData?.resource?.type || SdkModels.ResourceType.Application],
    registeredModuleName: (openedActionData?.resource?.data?.name || ''),
    showModuleSubDescription: false,
    environmentName: (openedActionData?.environment?.name || ''),
    status: (openedActionData?.status || SdkModels.ActionStatus.Pending),
    startedAt,
    triggeredBy: (openedActionData?.triggered_by_user?.name || ''),
    successCounter: (openedActionData?.summary?.servers.completed || 0),
    failedCounter: (openedActionData?.summary?.servers.failed || 0),
    isLoading: (openedActionData === null),
  }

  const renderRowSubComponent = ({ row }: any): JSX.Element => {
    const { server_id, order }: TableData = row.original
    const stepLog: ActionLog | null = findActionLogStep(server_id, order)

    return (<LoggerUtils text={(stepLog?.actionLogOutput || '')} />)
  }

  const mountTableData = useCallback((openedAction: SdkModels.Action): void => {
    const servers: SdkModels.ServerAction[] | undefined = openedAction.servers

    if (Array.isArray(servers)) {
      const tableData: TableData[] = servers.map((server: SdkModels.ServerAction) => {
        const stepsServer: SdkModels.ActionStep[] = (server.steps || [])
        const { Pending, Failed, InProgress } = SdkModels.ActionStatus

        const subRowsStepsServer: TableData[] = stepsServer.map((step) => ({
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
            activated: (step.status === InProgress),
            lineBackgroundColor: LINE_COLOR_BY_STATUS.subRow[step.status].background,
            lineHoverColor: LINE_COLOR_BY_STATUS.subRow[step.status].hover,
          },
          rowType: RowTypes.SubRow,
          server_id: server.server_id || 0,
          order: step.order,
        }))

        const serverRow: TableData = {
          name: `# ${server.server_id}`,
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
            activated: (server.status === Failed || server.status === InProgress),
            lineBackgroundColor: LINE_COLOR_BY_STATUS.row[server.status || Pending].background,
            lineHoverColor: LINE_COLOR_BY_STATUS.row[server.status || Pending].hover,
          },
          rowType: RowTypes.Row,
          server_id: server.server_id || 0,
          order: 0,
        }

        if (stepsServer.length === 1) {
          return {
            ...serverRow,
            rowType: RowTypes.Row,
            subRows: [],
            server_id: subRowsStepsServer[0].server_id,
            order: subRowsStepsServer[0].order,
          }
        }

        return serverRow
      })

      setLoadingData(false)
      setTableData(tableData)
    }
  }, [])

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: ({ row }: any) => {
        const tableData: TableData = row.original

        if (row.values?.name) {
          if (tableData.rowType === RowTypes.Row) {
            return <FirstCell
              color={getColor('server')}
              icon='server'
              value={row.values?.name}
            />
          }
          return row.values?.name
        }
        return null
      }
    },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: ({ row }: any) => {
        return row.values?.duration ? counterComponent(row.values.duration) : null
      }
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: ({ row }: any) => {
        return row.values?.status ? handleStatusContent(row.values.status) : null
      }
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      Header: '',
      Cell: ({ row }: any) => {
        if (openedActionData?.resource?.id) {
          const handleRowExpandedOnClick = row.getToggleRowExpandedProps().onClick

          const { rowType, subRows, status, server_id, order }: TableData = row.original

          const subRowsEmpty = subRows.length === 0

          const isSubRow = ((rowType === RowTypes.Row && subRowsEmpty) || (rowType === RowTypes.SubRow))

          if (status && isSubRow) {
            const { Pending, InProgress } = SdkModels.ActionStatus
            const disabledButton = [Pending, InProgress].includes(status)

            return <Button
              type='button'
              typeSize='medium'
              icon={row.isExpanded ? 'upArrow' : 'downArrow'}
              revertOrientation
              onClick={() => {
                handleFetchActionStepLog(server_id, order)
                handleRowExpandedOnClick && handleRowExpandedOnClick()
              }}
              disabled={disabledButton}
            >LOG</Button>
          }
          // Use the row.canExpand and row.getToggleRowExpandedProps prop getter
          // to build the toggle for expanding a row
          if (row.canExpand) {
            return <Button
              type='button'
              typeSize='medium'
              icon={row.isExpanded ? 'upArrow' : 'downArrow'}
              buttonType={ButtonType.OutlinedAuxiliary}
              revertOrientation
              onClick={() => {
                handleRowExpandedOnClick && handleRowExpandedOnClick()
              }}
            >STEPS</Button>
          }
        }
        return null
      }
    },
  ]

  useEffect(() => {
    if (openedActionStepLog.data !== null) {
      handleActionLogStorage()
    }
  }, [openedActionStepLog.data])

  useEffect(() => {
    if (openedAction.data !== null) {
      mountTableData(openedAction.data)
    }
  }, [openedAction.data])

  useEffect(() => {
    if (actionId) {
      startPollingOpenedAction(actionId)
    }

    return () => {
      stopPollingOpenedAction()
      resetOpenedAction()
      resetOpenedActionStepLog()
    }
  }, [actionId])

  return (<Fragment>
    <ProgressViewerHeader
      actionName={progressViewerHeaderData.actionName}
      moduleName={progressViewerHeaderData.moduleName}
      moduleIcon={progressViewerHeaderData.moduleIcon}
      registeredModuleName={progressViewerHeaderData.registeredModuleName}
      showModuleSubDescription={progressViewerHeaderData.showModuleSubDescription}
      environmentName={progressViewerHeaderData.environmentName}
      status={progressViewerHeaderData.status}
      startedAt={progressViewerHeaderData.startedAt}
      triggeredBy={progressViewerHeaderData.triggeredBy}
      successCounter={progressViewerHeaderData.successCounter}
      failedCounter={progressViewerHeaderData.failedCounter}
      isLoading={progressViewerHeaderData.isLoading}
    />
    <ListTable
      columns={columns}
      data={tableData}
      color={currentRoute().stroke}
      hoverColor={currentRoute().background}
      loading={loadingData}
      emptyTableMessage='You have no action at this time.'
      renderRowSubComponent={renderRowSubComponent}
    />
  </Fragment>)
}

export default ProgressViewerUtils
