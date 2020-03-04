import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import MultiStepForm from 'app/components/core/MultiStepForm'

const StepManager = ({ steps, shouldGoLastStep, handleSubmit, ...restProps }) => {
  const [step, setStep] = useState(0)
  const [lastVisited, setLastVisited] = useState(0)
  const lastStep = steps.length - 1
  const hasNext = steps.length - 1 > step
  const hasPrevious = step > 0
  const Step = steps[step]

  useEffect(() => {
    shouldGoLastStep && setStep(lastStep)
  }, [shouldGoLastStep])

  const nextStep = () => hasNext && (
    setStep(step + 1),
    setLastVisited(step + 1)
  )

  const previousStep = () => setStep(
    hasPrevious ? step - 1 : step
  )

  const setStepOnCLick = (index, step) => setStep(
    index <= lastVisited ? index : step
  )

  return (
    <MultiStepForm
      steps={steps}
      Step={Step}
      step={step}
      hasNext={hasNext}
      hasPrevious={hasPrevious}
      nextStep={nextStep}
      previousStep={previousStep}
      setStepOnCLick={setStepOnCLick}
      handleSubmit={value => {
        handleSubmit()
        nextStep()
      }}
      {...restProps}
    />
  )
}

StepManager.propTypes = {
  steps: PropTypes.array.isRequired,
  shouldGoLastStep: PropTypes.func,
  handleSubmit: PropTypes.func,
}

export default StepManager
