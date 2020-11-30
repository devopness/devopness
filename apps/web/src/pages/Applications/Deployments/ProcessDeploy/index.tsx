import React, { useState, useEffect, Fragment, useCallback } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import ListTable from '../../../../app/components/core/ListTable'
import Button from '../../../../components/Button'
import TimerCounter from '../../../../components/TimerCounter'

import iconLoader from '../../../../app/helpers/iconLoader'
import { getColor } from '../../../../app/helpers/theme'

import { useActions } from '../../../../app/redux/actions'

import {
  ActionsContainer,
  StatusContent,
  IconContent,
  PreFormatted
} from './styled'

import { useDeployments } from '../../../../app/redux/deployments'
import Logger from './Logger'

interface DeploymentStep extends SdkModels.DeploymentStep {
  deploymentId: number;
}

interface StatusColor {
  icon: string;
  status: SdkModels.ActionStatus;
  label: string;
  color: string;
}

const ProcessDeploy = (): JSX.Element => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<DeploymentStep[]>([])
  const [logList, setLogList] = useState<SdkModels.Log[]>([])

  const {
    openedDeployment,
    fetchDeploymentStepLog,
    stepLogger,
    resetOpenedDeployment
  } = useDeployments()
  const {
    startPollingOpenedAction,
    stopPollingOpenedAction,
    resetOpenedAction,
    openedAction
  } = useActions()

  const openedDeployAction: SdkModels.Action = openedAction.data

  const handleFetchDeploymentLog = useCallback((deploymentId: number, stepOrder: number) => {
    const isLoaded = logList.find((log: SdkModels.Log) => {
      const currentLog = log.servers[0]
      if (currentLog.steps) {
        currentLog.id === deploymentId &&
          currentLog.steps[0].order === stepOrder
      }
      return false
    })

    if (!isLoaded) {
      fetchDeploymentStepLog(deploymentId, stepOrder)
    }
  }, [logList])

  const handleLogList = () => {
    if (stepLogger?.data) {
      const currentLog: SdkModels.Log = stepLogger.data

      if (logList.length === 0) {
        setLogList([currentLog])
      } else {
        const newLogList = logList.filter((props: SdkModels.Log) => {
          const serverPreviusLog = props.servers[0]
          const serverCurrentLog = currentLog.servers[0]

          if (serverPreviusLog.steps && serverCurrentLog.steps) {
            return serverPreviusLog.steps[0].order !== serverCurrentLog.steps[0].order
          }
          return false
        })

        setLogList([...newLogList, currentLog])
      }
    }
  }

  const handleDeploymentStepLog = (stepOrder: number): string => {
    const takesFirstStep: (SdkModels.ServerActionLogStep | null)[] = logList
      .map((log: SdkModels.Log) => {
        const [server]: SdkModels.ServerActionLog[] = log.servers

        return (server.steps && server.steps[0]) || null
      })
    console.log(takesFirstStep, stepOrder)
    const actionLogStep = takesFirstStep.find((step) => (step?.order === stepOrder))

    return `${actionLogStep?.output}` || ''
  }

  const renderRowSubComponentLog = (data: any) => {
    const deployment: DeploymentStep = data.row.original
    return (
      <div>
        <PreFormatted>
          <Logger text={handleDeploymentStepLog(deployment.order)} />
        </PreFormatted>
      </div>
    )
  }

  const counterComponent = useCallback((actionStep: SdkModels.ActionStep): JSX.Element => {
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

  const tableActions = (actionStep: DeploymentStep, row: any): JSX.Element => {
    return (
      <ActionsContainer key={row.index}>
        <Button
          key={actionStep?.deploymentId}
          type='button'
          revertOrientation
          typeSize='medium'
          icon={row.isExpanded ? 'upArrow' : 'downArrow'}
          onClick={() => {
            handleFetchDeploymentLog(actionStep?.deploymentId, actionStep.order)
            row.getToggleRowExpandedProps()?.onClick()
          }}
          disabled={handleDisabledRowStepButton(row)}
        >LOG</Button>
      </ActionsContainer>
    )
  }

  const getStatusColor = (statusName: SdkModels.ActionStatus): StatusColor | null => {
    const statusColorList: StatusColor[] = [
      { icon: 'success', status: SdkModels.ActionStatus.Completed, label: 'Success', color: 'success' },
      { icon: 'error', status: SdkModels.ActionStatus.Failed, label: 'Failed', color: 'failed50' },
      { icon: 'snooze', status: SdkModels.ActionStatus.Pending, label: 'Waiting', color: 'gray50' },
      { icon: 'timeroff', status: SdkModels.ActionStatus.InProgress, label: 'In progress', color: 'progress50' }
    ]

    const statusObject = statusColorList.find((statusColor) => {
      return (statusColor.status === statusName)
    })

    return statusObject || null
  }

  const handleDisabledRowStepButton = useCallback((row: any): boolean => {
    return !['completed', 'failed'].includes(row?.original?.status)
  }, [])

  const handleDisabledRowAfterStep = useCallback((): number => {
    if (openedDeployAction && openedDeployAction.status && openedDeployAction.servers) {
      const [server] = openedDeployAction.servers
      const current_step = server?.current_step?.order || -1

      const enableLineInStatus: string[] = [
        SdkModels.ActionStatus.Completed,
        SdkModels.ActionStatus.Failed,
        SdkModels.ActionStatus.InProgress
      ]

      const isStatusCurrent = enableLineInStatus.includes(openedDeployAction.status)
      return isStatusCurrent ? current_step : (current_step - 1)
    }

    return -1
  }, [openedDeployAction])

  const handleStatusContent = (actionStep: SdkModels.ActionStep): JSX.Element => {
    if (actionStep.status) {
      const statusColor = getStatusColor(actionStep.status)

      return (
        <StatusContent key={actionStep.id}>
          <IconContent color={statusColor?.color} >
            {iconLoader(statusColor?.icon, 13)}
          </IconContent>
          <span>{statusColor?.label}</span>
        </StatusContent>
      )
    }

    return (<Fragment />)
  }

  const handleDeploymentActionsData = useCallback(() => {
    if (openedDeployAction && openedDeployAction.servers) {
      const [server]: SdkModels.ServerAction[] = openedDeployAction.servers
      const deploymentId = openedDeployAction.resource?.id

      if (Array.isArray(server.steps) && deploymentId) {
        const steps = server.steps
          .map(step => ({
            deploymentId,
            ...step
          }))

        setTableData(steps)

        if (loadData) {
          setLoadData(false)
        }
      }
    }
  }, [openedDeployAction])

  useEffect(() => {
    console.log(tableData)
  }, [tableData])

  useEffect(() => {
    handleLogList()
  }, [stepLogger.data])

  useEffect(() => {
    handleDeploymentActionsData()
  }, [openedAction.data])

  useEffect(() => {
    if (openedDeployment.data) {
      const actionId = openedDeployment.data?.last_action?.id
      startPollingOpenedAction(actionId)
    }
  }, [openedDeployment.data])

  useEffect(() => {
    return () => {
      stopPollingOpenedAction()
      resetOpenedAction()
      resetOpenedDeployment()
    }
  }, [])

  const columns = [
    { accessor: 'name', Header: 'Steps' },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: (data: any) => {
        const actionStep: SdkModels.ActionStep = data?.row?.original
        return counterComponent(actionStep)
      }
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: (data: any) => {
        const actionStep: SdkModels.ActionStep = data?.row?.original
        return handleStatusContent(actionStep)
      }
    },
    {
      id: 'expander',
      accessor: 'actions',
      Cell: ({ row }: any) => {
        const actionStep: DeploymentStep = row?.original
        return tableActions(actionStep, row)
      }
    }
  ]

  return (
    <ListTable
      key='deployments'
      columns={columns}
      data={tableData}
      color={getColor('red40')}
      hoverColor={getColor('red20')}
      loading={loadData}
      buttons
      renderRowSubComponent={renderRowSubComponentLog}
      disabledRowAfter={handleDisabledRowAfterStep()}
    />
  )
}

export default ProcessDeploy
