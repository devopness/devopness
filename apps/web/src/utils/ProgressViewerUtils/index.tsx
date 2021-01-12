import React, { Fragment, memo, useCallback, useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import currentRoute from '../../app/helpers/currentRoute'
import { getColor } from '../../app/helpers/theme'
import { useActions } from '../../app/redux/actions'
import iconLoader from '../../helpers/iconLoader'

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

interface ProgressViewerUtilsProps {
  actionId: number;
  handleFetchLog(): void;
  logData: SdkModels.Log | null;
}

enum LevelTypes {
  Row = "row",
  SubRow = "subrow"
}

interface StatusColor {
  icon: string;
  status: SdkModels.ActionStatus;
  label: string;
  color: string;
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
  values: SdkModels.ActionStep | SdkModels.ServerAction;
  disabled: boolean;
  level: LevelTypes;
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

const moduleIcons = {
  [SdkModels.ResourceType.Application]: { iconName: 'devices', bgColorIcon: getColor('applications') },
  [SdkModels.ResourceType.Cronjob]: { iconName: 'alarmOn', bgColorIcon: getColor('cronJob') },
  [SdkModels.ResourceType.Deployment]: { iconName: 'devices', bgColorIcon: getColor('applications') },
  [SdkModels.ResourceType.Daemon]: { iconName: 'eye2Line', bgColorIcon: getColor('daemon') },
  [SdkModels.ResourceType.NetworkRule]: { iconName: 'security', bgColorIcon: getColor('network') },
  [SdkModels.ResourceType.Server]: { iconName: 'server', bgColorIcon: getColor('server') },
  [SdkModels.ResourceType.Service]: { iconName: 'fillGearFill', bgColorIcon: getColor('service') },
  [SdkModels.ResourceType.SshKey]: { iconName: 'key', bgColorIcon: getColor('sshKey') },
  [SdkModels.ResourceType.SslCertificate]: { iconName: 'key', bgColorIcon: getColor('sshKey') },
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

  // Progress viewer header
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
    moduleIcon: moduleIcons[(actionData?.resource?.type || SdkModels.ResourceType.Application)],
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

  // Progress viewer table
  const renderRowSubComponent = ({ row }: any) => {
    const values: SdkModels.ActionStep = row.original.values
    let output: string = ''

    if (logData) {
      const servers = logData.servers.filter((server) => (server.id === values.server_id))
      const [stepLog] = servers.map((server) => {
        let [step] = (server.steps?.filter((step) => (step.order === values.order)) || [])
        return (step || null)
      })

      output = (stepLog?.output || '')
    }

    return (<LoggerUtils text={output} />)
  }

  const getStatusColor = (statusName: SdkModels.ActionStatus): StatusColor | null => {
    const statusColorList: StatusColor[] = [
      { icon: 'checkCircle', status: SdkModels.ActionStatus.Completed, label: 'Success', color: getColor('success') },
      { icon: 'error', status: SdkModels.ActionStatus.Failed, label: 'Failed', color: getColor('failed50') },
      { icon: 'snooze', status: SdkModels.ActionStatus.Pending, label: 'Waiting', color: getColor('gray50') },
      { icon: 'timeroff', status: SdkModels.ActionStatus.InProgress, label: 'In progress', color: getColor('progress50') }
    ]

    const statusObject = statusColorList.find((statusColor) => {
      return (statusColor.status === statusName)
    })

    return statusObject || null
  }

  const handleStatusContent = (status: SdkModels.ActionStatus) => {
    if (status) {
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

    return <Fragment />
  }

  const mountTableData = useCallback((openedAction: SdkModels.Action) => {
    const servers: SdkModels.ServerAction[] | undefined = openedAction.servers

    if (Array.isArray(servers)) {
      const tableData = servers.map((server: SdkModels.ServerAction) => {
        const serverSteps = server.steps || []

        const subRows: TableData[] = serverSteps.map((step) => ({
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
          values: step,
          disabled: step.status === SdkModels.ActionStatus.Pending,
          level: LevelTypes.SubRow,
          subRows: []
        }))

        const serverRowWithOneStep = (subRows.length === 1)
          ? { values: subRows[0].values, level: LevelTypes.Row, subRows: [] }
          : {}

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
          values: server,
          disabled: server.status === SdkModels.ActionStatus.Pending,
          level: LevelTypes.Row,
          subRows,
          ...serverRowWithOneStep
        }

        return serverRow
      })

      setLoadingData(false)
      setTableData(tableData)
    }
  }, [])

  const counterComponent = useCallback((actionStep: SdkModels.ActionStep) => {
    const { Completed, Failed, Pending, InProgress } = SdkModels.ActionStatus

    const resetTimer = [Failed, Pending].includes(actionStep.status)
    const stopTimer = [Completed].includes(actionStep.status)
    const startTimer = [InProgress].includes(actionStep.status)

    return (
      <TimerCounter
        key={actionStep.id}
        timerStartDate={actionStep.started_at}
        timerFinalDate={actionStep.completed_at}
        resetTimer={resetTimer}
        stopTimer={stopTimer}
        startTimer={startTimer}
      />
    )
  }, [])

  const columns = [
    {
      accessor: 'name',
      Header: 'Servers',
      Cell: ({ row }: any) => {
        const tableData: TableData = row.original

        if (tableData.level === LevelTypes.Row) {
          return <FirstCell
            color={getColor('server')}
            icon='server'
            value={row.values?.name}
          />
        }

        return row.values?.name
      }
    },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: ({ row }: any) => counterComponent(row?.values.duration)
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: ({ row }: any) => handleStatusContent(row?.values.status)
    },
    {
      // Build our expander column
      id: 'expander', // Make sure it has an ID
      Header: '',
      Cell: ({ row }: any) => {
        const tableData: TableData = row.original

        const isSubRow = tableData.level === LevelTypes.SubRow
        const noSubRows = tableData.subRows.length === 0

        if (isSubRow || (!isSubRow && noSubRows)) {
          const statusCompleted = tableData.status === SdkModels.ActionStatus.Completed
          const statusFailed = tableData.status === SdkModels.ActionStatus.Failed

          return <Button
            type='button'
            typeSize='medium'
            revertOrientation
            onClick={() => {
              handleFetchLog()
              row.getToggleRowExpandedProps()?.onClick &&
                row.getToggleRowExpandedProps().onClick()
            }}
            icon={row.isExpanded ? 'upArrow' : 'downArrow'}
            disabled={!(statusCompleted || statusFailed)}
          >LOG</Button>
        }
        // Use the row.canExpand and row.getToggleRowExpandedProps prop getter
        // to build the toggle for expanding a row
        if (row.canExpand) {
          return <Button
            type='button'
            buttonType={ButtonType.OutlinedAuxiliary}
            revertOrientation
            onClick={() => {
              row.getToggleRowExpandedProps()?.onClick &&
                row.getToggleRowExpandedProps().onClick()
            }}
            typeSize='medium'
            icon={row.isExpanded ? 'upArrow' : 'downArrow'}
          >STEPS</Button>
        }

        return null
      }
    },
  ]

  useEffect(() => {
    if (openedAction.data !== null) {
      mountTableData(openedAction.data)
    }
  }, [openedAction.data])

  useEffect(() => {
    if (actionId && actionId !== 0) {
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
      renderRowSubComponent={renderRowSubComponent}
      isStaticSubcomponent
    />
  </Fragment>)
}

export default memo(ProgressViewerUtils)
