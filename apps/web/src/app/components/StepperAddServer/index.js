import React, { useState, useEffect } from 'react'

import MultiStepForm from 'app/components/core/MultiStepForm'

import { useServers } from 'app/redux/servers'

import SelectProviderStep from './SelectProvider'
import ServerSpecsStep from './ServerSpecs'
import SelectDBStep from './SelectDB'
import SelectDBManagerStep from './SelectDBManager'
import ConfirmationStep from './Confirmation'
import WaitStep from './WaitDeploy'

const steps = [
  SelectProviderStep,
  ServerSpecsStep,
  SelectDBStep,
  SelectDBManagerStep,
  ConfirmationStep,
  WaitStep,
]

const StepperContainer = () => {
  const [data, setData] = useState({})
  const [step, setStep] = useState(0)
  const [lastVisited, setLastVisited] = useState(0)
  const hasNext = steps.length - 1 > step
  const hasPrevious = step > 0
  const Step = steps[step]
  const { openedServer } = useServers()

  const nextStep = () => hasNext &&
    (
      setStep(step + 1),
      setLastVisited(step + 1)
    )

  useEffect(() => {
    openedServer && openedServer.id && setStep(5)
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
      handleClose={() => window.location.replace('https://staging.devopness.com/projects')}
    />
  )
}

export default StepperContainer
