import React, { useState, useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import find from 'lodash/find'

import ListTable from '../../../../app/components/core/ListTable'
import Button from '../../../../components/Button'
import TimerCounter from '../../../../components/TimerCounter'

import iconLoader from '../../../../app/helpers/iconLoader'
import { getColor } from '../../../../app/helpers/theme'

import { useActions } from '../../../../app/redux/actions'

import {
  ActionsContainer,
  StatusContent,
  IconContent
} from './styled'

import { useDeployments } from '../../../../app/redux/deployments'

interface Log extends SdkModels.Log {
  deploymentId: number;
  deploymentStepOrder: number;
}

interface DeploymentStep extends SdkModels.DeploymentStep {
  deployment_id: number;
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
  const [logList, setLogList] = useState<Log[]>([])

  const {
    openedDeployment,
    fetchDeployment,
    fetchDeploymentStepLog,
    stepLogger,
    resetOpenedDeployment
  } = useDeployments()
  const { getFilteredActionsByResource } = useActions()

  const getDeploymentStepLog = (stepOrder: number) => {
    const firstStepLogOfFirstServer = logList.map((log) => {
      const [server] = log.servers
      const [step] = server.steps || []

      return step
    })

    const log = firstStepLogOfFirstServer.find((step) => (step.order === stepOrder))

    return log?.output
  }

  const renderRowSubComponentLog = (data: any) => {
    const deployment: DeploymentStep = data.row.original
    return (<div>
      <pre>
        {getDeploymentStepLog(deployment.order)}
      </pre>
    </div>)
  }

  const counterComponent = (data: any): JSX.Element => {
    const {
      started_at,
      completed_at,
      id,
      status
    } = data?.row?.original

    const { Completed, Failed, Pending, InProgress } = SdkModels.ActionStatus

    const resetTimer = [Failed, Pending].includes(status)
    const stopTimer = [Completed].includes(status)
    const startTimer = [InProgress].includes(status)

    return (
      <TimerCounter
        key={id}
        timerStartDate={started_at}
        timerFinalDate={completed_at}
        resetTimer={resetTimer}
        stopTimer={stopTimer}
        startTimer={startTimer}
      />
    )
  }

  const tableActions = (data: any): JSX.Element => {
    const deployment: DeploymentStep = data.row.original

    return (
      <ActionsContainer key={data.row.index}>
        <Button
          key={deployment.deployment_id}
          type='button'
          revertOrientation
          typeSize={'medium'}
          icon={data.row.isExpanded ? 'upArrow' : 'downArrow'}
          onClick={() => {
            handleFetchDeploymentStepLog(deployment)
            handleOpeningAndClosingTheLog(data.row)
          }}
          disabled={handleDisabledRowStepButton(data.row)}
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
    }) || null

    return statusObject
  }

  const handleFetchDeploymentStepLog = (deployment: DeploymentStep) => {
    if (deployment !== null) {
      const deploymentId: number = deployment.deployment_id
      const deploymentStepOrder: number = deployment.order

      const isLoaded = logList.find((log) => {
        return (log.deploymentId === deploymentId && log.deploymentStepOrder === deploymentStepOrder)
      })

      if (!isLoaded) {
        fetchDeploymentStepLog(deploymentId, deploymentStepOrder)
      }
    }
  }

  const handleOpeningAndClosingTheLog = (row: any) => {
    const { onClick } = row.getToggleRowExpandedProps()
    onClick && onClick()
  }

  const handleDisabledRowStepButton = (row: any): boolean => {
    return !['completed', 'failed'].includes(row?.original?.status)
  }

  const handleDisabledRowAfterStep = (): number => {
    if (['completed', 'failed', 'in-progress'].includes(openedDeployment?.data?.status)) {
      return (openedDeployment?.data?.current_step || -1)
    }

    return (openedDeployment?.data?.current_step - 1)
  }

  const handleStatusContent = (data: any): JSX.Element => {
    if (data.row.original.status) {
      const statusColor = getStatusColor(data.row.original.status)

      return (
        <StatusContent key={data.row.original.id}>
          <IconContent color={statusColor?.color} >
            {iconLoader(statusColor?.icon, 13)}
          </IconContent>
          <span>{statusColor?.label}</span>
        </StatusContent>
      )
    }

    return (<></>)
  }

  const handleDeploymentActions = () => {
    if (openedDeployment.data && !openedDeployment.loading && currentPendingAction) {
      const { status, current_step } = openedDeployment.data

      if (currentPendingAction.servers[0].status !== status || currentPendingAction.servers[0].current_step !== current_step) {
        fetchDeployment(openedDeployment.data?.id)
      }
    }
  }

  const handleDeploymentTableData = () => {
    if (openedDeployment && openedDeployment.data != null) {
      const deploymentData: SdkModels.Deployment = openedDeployment.data
      const deploymentSteps: DeploymentStep[] = deploymentData.steps.map((step: SdkModels.DeploymentStep) => ({
        deployment_id: deploymentData.id,
        ...step
      }))

      setTableData(deploymentSteps)
      setLoadData(false)
    }
  }

  const handleLogList = () => {
    if (stepLogger && stepLogger.data !== null) {
      const newLogger = stepLogger.data

      if (logList.length === 0) {
        setLogList([newLogger])
      } else {
        const newLogList = logList.filter((props) => {
          return props.deploymentStepOrder !== newLogger.deploymentStepOrder
        })

        setLogList([...newLogList, newLogger])
      }
    }
  }

  const currentPendingAction = find(
    getFilteredActionsByResource('deployment'),
    action => action.resource_id === openedDeployment.data?.id
  )

  useEffect(() => {
    handleDeploymentActions()
  }, [currentPendingAction])

  useEffect(() => {
    handleDeploymentTableData()
  }, [openedDeployment.data])

  useEffect(() => {
    handleLogList()
  }, [stepLogger.data])

  useEffect(() => {
    setLoadData(true)
    return () => {
      resetOpenedDeployment()
    }
  }, [])

  const columns = [
    { accessor: 'name', Header: 'Steps' },
    {
      accessor: 'duration',
      Header: 'Duration',
      Cell: (data: any) => useMemo(() => counterComponent(data), [])
    },
    {
      accessor: 'status',
      Header: 'Status',
      Cell: (data: any) => useMemo(() => handleStatusContent(data), [])
    },
    {
      id: 'expander',
      accessor: 'actions',
      Header: () => null,
      Cell: (data: any) => useMemo(() => tableActions(data), [data])
    }
  ]

  return (
    <ListTable
      key='deployments'
      columns={columns}
      data={tableData || []}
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
