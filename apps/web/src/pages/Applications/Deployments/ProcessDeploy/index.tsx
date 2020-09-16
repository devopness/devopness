import React, { useState, useEffect } from 'react'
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

interface Logger {
  deploymentId?: number;
  deploymentStepId?: number;
  output?: string;
}

const ProcessDeploy: React.FC = (): JSX.Element => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<SdkModels.Deployment[]>([])
  const [loggerList, setLoggerList] = useState<Logger[]>([])

  const {
    openedDeployment,
    fetchDeployment,
    fetchDeploymentStepLog,
    stepLogger,
    resetOpenedDeployment
  } = useDeployments()
  const { getFilteredActionsByResource } = useActions()

  const getStatusColor = (statusName: SdkModels.ActionStatus) => {
    const statusColorList = [
      { icon: 'success', status: SdkModels.ActionStatus.Completed, label: 'Success', color: 'success' },
      { icon: 'error', status: SdkModels.ActionStatus.Failed, label: 'Failed', color: 'failed50' },
      { icon: 'snooze', status: SdkModels.ActionStatus.Pending, label: 'Waiting', color: 'gray50' },
      { icon: 'timeroff', status: SdkModels.ActionStatus.InProgress, label: 'In progress', color: 'progress50' }
    ]

    const statusObject = statusColorList.find(({ status }) => (status === statusName))

    return statusObject
  }

  const handleLoggerSearch = (row: any) => {
    if (row && row.original !== null) {
      const deploymentId: number = row.original.deploy_id
      const deploymentStepId: number = row.original.id

      const isLoaded = loggerList.find((log) => {
        return (log.deploymentId === deploymentId && log.deploymentStepId === deploymentStepId)
      })

      if (!isLoaded) {
        fetchDeploymentStepLog(deploymentId, deploymentStepId)
      }
    }
  }

  const handleOpeningAndClosingTheLogger = (row: any) => {
    const { onClick } = row.getToggleRowExpandedProps()
    onClick && onClick()
  }

  const renderRowSubComponentLogger = (data: any) => {
    const logger = loggerList.find(({ deploymentStepId }) => (deploymentStepId === data.row.original.id))

    return (<div><pre>{logger?.output}</pre></div>)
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

  const actions = (data: any): JSX.Element => {

    return (
      <ActionsContainer key={data?.row.index}>
        <Button
          type='button'
          key={data?.row.original.id}
          revertOrientation
          typeSize={'medium'}
          icon={data?.row.isExpanded ? 'upArrow' : 'downArrow'}
          onClick={() => {
            handleLoggerSearch(data?.row)
            handleOpeningAndClosingTheLogger(data?.row)
          }}
          disabled={handleDisabledRowStepButton(data?.row)}
        >LOG</Button>
      </ActionsContainer>
    )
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
          <IconContent color={statusColor?.color} >{iconLoader(statusColor?.icon, 13)}</IconContent>
          <span>{statusColor?.label}</span>
        </StatusContent>
      )
    }

    return (<></>)
  }

  const currentPendingAction = find(
    getFilteredActionsByResource('deployment'),
    action => action.resource_id === openedDeployment.data?.id
  )

  useEffect(() => {
    if (openedDeployment.data && !openedDeployment.loading && currentPendingAction) {
      const { status, current_step } = openedDeployment.data

      if (currentPendingAction.servers[0].status !== status || currentPendingAction.servers[0].current_step !== current_step) {
        fetchDeployment(openedDeployment.data?.id)
      }
    }
  }, [currentPendingAction])

  useEffect(() => {
    if (openedDeployment && openedDeployment.data != null) {
      const deploymentData = openedDeployment.data
      const deploymentSteps = deploymentData.steps.map((step: any) => ({
        deploy_id: deploymentData.id, ...step
      }))

      setTableData(deploymentSteps)
      setLoadData(false)
    }
  }, [openedDeployment.data])

  useEffect(() => {
    if (stepLogger && stepLogger.data !== null) {
      const newLogger = stepLogger.data

      if (loggerList.length === 0) {
        setLoggerList([newLogger])
      } else {
        const newLoggerList = loggerList.filter(({ deploymentStepId }) => (deploymentStepId !== newLogger.deploymentStepId))
        setLoggerList([...newLoggerList, newLogger])
      }
    }
  }, [stepLogger.data])


  useEffect(() => {
    setLoadData(true)
    return () => {
      resetOpenedDeployment()
    }
  }, [])

  const columns = [
    { accessor: 'name', Header: 'Steps' },
    { accessor: 'duration', Header: 'Duration', Cell: (data: any): JSX.Element => counterComponent(data) },
    { accessor: 'status', Header: 'Status', Cell: (data: any): JSX.Element => handleStatusContent(data) },
    { id: 'expander', accessor: 'actions', Header: () => null, Cell: (data: any): JSX.Element => actions(data) },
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

      renderRowSubComponent={renderRowSubComponentLogger}
      disabledRowAfter={handleDisabledRowAfterStep()}
    />
  )
}

export default ProcessDeploy
