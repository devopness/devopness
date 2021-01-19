import React, { Fragment, memo, useCallback, useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import currentRoute from '../../app/helpers/currentRoute'
import { getColor } from '../../app/helpers/theme'
import { useActions } from '../../app/redux/actions'
import iconLoader from '../../helpers/iconLoader'

import Button, { ButtonType, ButtonProps } from '../../components/Button'
import FirstCell from '../../app/components/core/ListTable/FirstCell'
import ListTable from '../../app/components/core/ListTable'
import LoggerUtils from '../LoggerUtils'
import ProgressViewerHeader, { ProgressViewerHeaderData } from '../../components/ProgressViewerHeader'
import TimerCounter from '../../components/TimerCounter'

import {
  StatusContent,
  IconContent
} from './styled'

interface ProgressViewerUtilsProps {
  actionId: number;
  logData: SdkModels.Log | null;
  handleFetchLog(resourceId: number, stepOrder: number): void;
}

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
    name_human_readable: string;
  };
}

interface Action extends SdkModels.Action {
  resource?: Resource;
}
interface StatusColor {
  icon: string;
  status: SdkModels.ActionStatus;
  label: string;
  color: string;
}

interface ButtonSubComponentProps extends ButtonProps {
  label: string;
  rowIsExpanded: boolean;
}

const ButtonSubComponent = ({ label, rowIsExpanded, ...restProps }: ButtonSubComponentProps) => (
  <Button
    type='button'
    typeSize='medium'
    icon={rowIsExpanded ? 'upArrow' : 'downArrow'}
    revertOrientation
    {...restProps}
  >{label}</Button>
)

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

const getStatusColor = (statusName: SdkModels.ActionStatus): StatusColor => {
  return ICON_STATUS_COLOR[statusName]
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

const handleStatusContent = (status: SdkModels.ActionStatus) => {
  const statusColor = getStatusColor(status)

  return (
    <StatusContent>
      <IconContent>
        {iconLoader(statusColor?.icon, 13, statusColor?.color)}
      </IconContent>
      <span>{statusColor?.label}</span>
    </StatusContent>
  )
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

const ProgressViewerUtils = ({ actionId, handleFetchLog, logData }: ProgressViewerUtilsProps) => {
  const [tableData, setTableData] = useState<TableData[]>([])
  const [loadingData, setLoadingData] = useState<boolean>(true)

  const {
    openedAction,
    startPollingOpenedAction,
    stopPollingOpenedAction,
    resetOpenedAction
  } = useActions()

  const actionData: Action = openedAction.data

  const startedAt: string = useMemo(() => {
    if (actionData?.started_at) {
      return moment(actionData.started_at).format('MMMM DD, YYYY, HH:mm:ss')
    }
    return ''
  }, [actionData?.started_at])

  const progressViewerHeaderData: ProgressViewerHeaderData = {
    actionName: (actionData?.type_human_readable || ''),
    moduleName: (actionData?.resource?.type_human_readable || ''),
    moduleIcon: MODULE_ICONS[(actionData?.resource?.type || SdkModels.ResourceType.Application)],
    registeredModuleName: (actionData?.resource?.data?.name_human_readable || ''),
    showModuleSubDescription: false,
    environmentName: (actionData?.environment?.type_human_readable || ''),
    status: (actionData?.status || SdkModels.ActionStatus.Pending),
    startedAt: startedAt,
    triggeredBy: (actionData?.triggered_by_user?.name || ''),
    successCounter: (actionData?.summary?.servers.completed || 0),
    failedCounter: (actionData?.summary?.servers.failed || 0),
    isLoading: (actionData === null),
  }

  const mountTableData = useCallback((openedAction: SdkModels.Action) => {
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
    return []
  }, [])

  const renderRowSubComponentTableData = ({ row }: any) => {
    const { server_id, order }: SdkModels.ActionStep = row.original
    let output: string = ''

    if (logData) {
      const servers: SdkModels.ServerActionLog[] = logData.servers.filter((server) => {
        return (server.id === server_id)
      })

      const serversWithStepLog = servers.map((server) => {
        const serverActionLogStep: SdkModels.ServerActionLogStep[] = (server.steps || [])
        const stepsLog = serverActionLogStep.filter((stepLog) => (stepLog.order === order))

        if (stepsLog.length > 0) {
          return stepsLog[0]
        }
        return null
      })

      if (serversWithStepLog.length > 0 && serversWithStepLog[0]?.output) {
        output = serversWithStepLog[0].output
      }
    }

    return (<LoggerUtils text={output} />)
  }

  const columns = useMemo(() => [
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
        if (actionData?.resource?.id) {
          const handleRowExpandedOnClick = row.getToggleRowExpandedProps().onClick

          const { rowType, subRows, status, order }: TableData = row.original

          const subRowsEmpty = subRows.length === 0
          const resourceId = actionData.resource?.id

          const isSubRow = ((rowType === RowTypes.Row && subRowsEmpty) || (rowType === RowTypes.SubRow))

          if (status && isSubRow) {
            const { Pending, InProgress } = SdkModels.ActionStatus
            const disabledButton = [Pending, InProgress].includes(status)

            return <ButtonSubComponent
              label='LOG'
              rowIsExpanded={row.isExpanded}
              onClick={() => {
                handleFetchLog(resourceId, order)
                handleRowExpandedOnClick && handleRowExpandedOnClick()
              }}
              disabled={disabledButton}
            />
          }
          // Use the row.canExpand and row.getToggleRowExpandedProps prop getter
          // to build the toggle for expanding a row
          if (row.canExpand) {
            return <ButtonSubComponent
              label='STEPS'
              rowIsExpanded={row.isExpanded}
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => {
                handleRowExpandedOnClick && handleRowExpandedOnClick()
              }}
            />
          }
        }
        return null
      }
    },
  ], [actionData?.resource?.id])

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
      renderRowSubComponent={renderRowSubComponentTableData}
    />
  </Fragment>)
}

export default memo(ProgressViewerUtils)
