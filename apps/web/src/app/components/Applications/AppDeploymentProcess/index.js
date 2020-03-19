import React, { useState, useEffect } from 'react'
import last from 'lodash/last'

import { useDeployments } from 'app/redux/deployments'
import { useActions } from 'app/redux/actions'

import TableLayout from 'app/components/core/TableLayout'
import DeploymentsTable from './DeploymentsTable'
import DeploymentsHeader from './DeploymentsHeader'
import Loader from 'app/components/core/Loader'

const AppDeploymentProcess = () => {
  const [currentStep, setCurrentStep] = useState(null)
  const [currentStatus, setCurrentStatus] = useState('pending')
  const { openedDeployment } = useDeployments()
  const { actions, getFilteredActionsByResource } = useActions()
  const [stepData, setStepData] = useState([])
  const pendingDeployments = getFilteredActionsByResource('deployment')

  const currentDeploymentAction = () => {
    return pendingDeployments &&
      openedDeployment &&
      last(pendingDeployments
        .filter(deploy =>
          deploy.resource.id === openedDeployment.id)
      )
  }

  const getCurrentStep = () => {
    let currentStep
    if (stepData) {
      for (var i = 0; i < stepData.length; i++) {
        if (stepData[i].status === 'failed') {
          currentStep = (i + 1)
          break
        }
        if (stepData[i].status === 'pending') {
          currentStep = (i + 1)
          break
        }
      }
    }
    return currentStep
  }

  const updateStepData = () => {
    const newDatastep = stepData.map((step, index) => {
      if (index < currentStep - 1) {
        step.status = 'completed'
      }
      if (index === currentStep - 1) {
        step.status = currentStatus === 'in-progress'
          ? 'pending'
          : currentStatus
      }
      return step
    })
    setStepData(newDatastep)
  }

  const getCurrentStatus = () => {
    if (stepData && stepData.length > 0) {
      if (stepData[stepData.length - 1].status === 'completed') {
        return 'completed'
      }
    }
    return (stepData.filter((step) => step.status === 'failed').length > 0)
      ? 'failed'
      : 'pending'
  }

  useEffect(() => {
    openedDeployment && openedDeployment.steps && setStepData(openedDeployment.steps)
  }, [openedDeployment])

  useEffect(() => {
    if (
      stepData &&
      stepData.length > 0
    ) {
      setCurrentStep(getCurrentStep())
      setCurrentStatus(getCurrentStatus())
    }
  }, [stepData])

  useEffect(() => {
    if (
      stepData &&
      stepData.length > 0 &&
      actions &&
      actions.length > 0
    ) {
      const currentAction = currentDeploymentAction()
      if (currentAction && currentAction.status && currentAction.current_step) {
        if (
          !(currentAction.status === 'in-progress' && currentStatus === 'pending') ||
          currentAction.status !== currentStatus ||
          currentAction.current_step !== currentStep
        ) {
          setCurrentStep(currentAction.current_step)
          setCurrentStatus(
            currentAction.status === 'in-progress'
              ? 'pending'
              : currentAction.status
          )
        }
      }
    }
  }, [pendingDeployments])

  useEffect(() => {
    updateStepData()
  }, [currentStatus, currentStep])

  return currentStep
    ? (
      <TableLayout header={null}>
        <DeploymentsHeader
          currentStatus={currentStatus}
          label={openedDeployment && openedDeployment.commit && openedDeployment.commit.repository}
          data={stepData}
          currentStep={currentStep}
        />
        <DeploymentsTable
          currentStatus={currentStatus}
          data={stepData}
          currentStep={currentStep}
        />
      </TableLayout>
    ) : <Loader variant='circle' text='Loading deployment steps...' />
}

export default AppDeploymentProcess
