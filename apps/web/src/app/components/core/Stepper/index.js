import React from 'react'
import FormLayout from 'app/components/core/FormLayout'
import ActionsControl from './ActionsControl'

import PropTypes from 'prop-types'

import {
  StepManager,
  DotStep,
} from './styled'

const Component = ({ steps, currentStepIndex, goToStep }) => {
  const currentStep = steps[currentStepIndex]

  const CurrentStepRender = () =>
    currentStep.component

  return (
    <FormLayout>
      <CurrentStepRender />

      <StepManager>
        {steps.map((key, index) =>
          <DotStep
            key={index}
            selected={index === currentStepIndex}
            onClick={() => goToStep(index)}
          />,
        )}
      </StepManager>

    </FormLayout>
  )
}
Component.propTypes = {
  goToStep: PropTypes.func,
  currentStepIndex: PropTypes.number,
  steps: PropTypes.arrayOf(
    PropTypes.shape(
      {
        component: PropTypes.func,
        onConfirm: PropTypes.func,
        onCancel: PropTypes.func,
        isInvalidForm: PropTypes.bool,
      },
    )),
}
export { ActionsControl }
export default Component
