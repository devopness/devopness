import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import MultiStepForm from 'app/components/core/MultiStepForm'

import { useServers } from 'app/redux/servers'
import { useActions } from 'app/redux/actions'

import SelectProviderStep from './SelectProvider'
import ServerSpecsStep from './ServerSpecs'
import ConfirmationStep from './Confirmation'
import WaitStep from './WaitDeploy'
import ServerInfoStep from './ServerInfo'

const steps = [
  ServerInfoStep,
  SelectProviderStep,
  ServerSpecsStep,
  ConfirmationStep,
  WaitStep,
]

const StepperContainer = () => {
  const [data, setData] = useState({})
  const [step, setStep] = useState(0)
  const [isClosed, setIsClosed] = useState(true)
  const [lastVisited, setLastVisited] = useState(0)
  const lastStep = steps.length - 1
  const hasNext = steps.length - 1 > step
  const hasPrevious = step > 0
  const Step = steps[step]
  const { openedServer, fetchServersByProjectId, resetOpenedServer } = useServers()
  const { hasPendingServer } = useActions()

  useEffect(() => {
    if (hasPendingServer) {
      setStep(lastStep)
    }
  }, [hasPendingServer])

  const nextStep = () => hasNext &&
    (
      setStep(step + 1),
      setLastVisited(step + 1)
    )

  useEffect(() => {
    openedServer && openedServer.id && setStep(steps.length - 1)
  }, [openedServer])

  const previousStep = () => setStep(hasPrevious
    ? step - 1
    : step
  )

  const setStepOnCLick = (index, step) => setStep(index <= lastVisited
    ? index
    : step
  )

  const addData = newData => setData({
    ...data,
    ...newData,
  })

  const handleDialogClose = () => resetOpenedServer() && fetchServersByProjectId() && setIsClosed(false)
  if (!isClosed) navigate('/project')
  return (
    <MultiStepForm
      withManager
      steps={steps}
      Step={Step}
      step={step}
      data={data}
      hasNext={hasNext}
      hasPrevious={hasPrevious}
      addData={addData}
      nextStep={nextStep}
      previousStep={previousStep}
      setStepOnCLick={setStepOnCLick}
      handleClose={() => handleDialogClose()}
    />
  )
}

export default StepperContainer
