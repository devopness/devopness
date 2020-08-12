import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import ListTable from '../../../../app/components/core/ListTable'
import Button from '../../../../components/Buttons'
import TimerCounter from '../../../../components/TimerCounter'
// import Logger from './Logger'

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

  const getStatusColor = (statusName: string) => {
    const statusList = [
      { icon: 'success', status: 'completed', label: 'Success', color: 'success' },
      { icon: 'error', status: 'failed', label: 'Failed', color: 'failed50' },
      { icon: 'snooze', status: 'pending', label: 'Waiting', color: 'gray50' },
      { icon: 'timeroff', status: 'in-progress', label: 'In progress', color: 'progress50' }
    ]

    const [statusObject] = statusList.filter(({ status }) => (status === statusName))

    return statusObject
  }

  const handleLoggerSearch = (row: any) => {
    if (row && row.original !== null) {
      const deploymentId: number = row.original.deploy_id
      const deploymentStepId: number = row.original.id

      const [isLoaded] = loggerList.filter((log) => {
        return (log.deploymentId === deploymentId && log.deploymentStepId === deploymentStepId)
      })

      if (!isLoaded) {
        fetchDeploymentStepLog(deploymentId, deploymentStepId)
      }
    }
  }

  // Open and close logger
  const handleOpeningTheLogger = (row: any) => {
    const { onClick } = row.getToggleRowExpandedProps()
    onClick && onClick()
  }

  // Create a function that will render our row sub components
  const renderRowSubComponentLogger = (data: any) => {
    const [logger] = loggerList.filter((log) => (log.deploymentStepId === data.row.original.id))

    return (<div><pre>{logger?.output}</pre></div>)
    // return (<Logger text={logger?.output || ' '} />)
  }

  const counterComponent = (data: any): JSX.Element => {
    const {
      started_at,
      completed_at,
      id,
      status
    } = data?.row?.original

    const resetTimer = status === 'failed' || status === 'pending'
    const stopTimer = status === 'completed'
    const startTimer = status === 'in-progress'

    return (<>
      <TimerCounter
        key={id}
        timerStartDate={started_at}
        timerFinalDate={completed_at}
        resetTimer={resetTimer}
        stopTimer={stopTimer}
        startTimer={startTimer}
      />
    </>)
  }

  const actions = (data: any): JSX.Element => {

    return (<>
      <ActionsContainer key={data?.row.index}>
        <Button
          type='button'
          key={data?.row.original.id}
          revertOrientation
          typeSize={'medium'}
          icon={data?.row.isExpanded ? 'upArrow' : 'downArrow'}
          onClick={() => {
            handleLoggerSearch(data?.row)
            handleOpeningTheLogger(data?.row)
          }}
          disabled={handleDisabledRowStepButton(data?.row)}
        >LOG</Button>
      </ActionsContainer>
    </>)
  }

  const handleDisabledRowStepButton = (row: any): boolean => {
    return (['completed', 'failed'].indexOf(row?.original?.status) !== -1) ? false : true
  }

  const handleDisabledRowAfterStep = (): number => {
    if (['completed', 'failed', 'in-progress'].indexOf(openedDeployment?.data?.status) !== -1) {
      return (openedDeployment?.data?.current_step || -1)
    }

    return (openedDeployment?.data?.current_step - 1)
  }

  const handleStatusContent = (data: any): JSX.Element => {
    if (data.row.original.status) {
      const { icon, label, color } = getStatusColor(data.row.original.status)

      return (<>
        <StatusContent key={data.row.original.id}>
          <IconContent color={color} >{iconLoader(icon, 13)}</IconContent>
          <span>{label}</span>
        </StatusContent>
      </>)
    }

    return (<></>)
  }

  const pendingDeployments = getFilteredActionsByResource('deployment')

  const [currentPendingAction] = (() => {
    if (openedDeployment?.data?.id && pendingDeployments) {
      return pendingDeployments
        .filter((action: any) => action.resource !== null)
        .filter((action: any) => action.resource.id === openedDeployment.data.id)
    }

    return []
  })()

  useEffect(() => {
    if (openedDeployment.data?.id && !openedDeployment.loading && currentPendingAction) {
      if (currentPendingAction?.status !== openedDeployment.data.status || currentPendingAction?.current_step !== openedDeployment.data.current_step) {
        fetchDeployment(openedDeployment.data.id)
      }
    }
  }, [currentPendingAction])

  useEffect(() => {
    if (openedDeployment && openedDeployment.data != null) {
      const deploymentData = openedDeployment.data
      const deploymentSteps = deploymentData.steps.map((step: any) => ({ deploy_id: deploymentData.id, ...step }))

      setTableData(deploymentSteps)
    }

    setLoadData(false)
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
