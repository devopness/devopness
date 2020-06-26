import React, { useState } from 'react'
import PropTypes from 'prop-types'

import clsx from 'clsx'
import Step from '@material-ui/core/Step'
import Typography from '@material-ui/core/Typography'

import Button from '../Buttons'

import {
  GridButtons,
  Stepper,
  StepLabel,
  BackButtons,
  FirstNextButton,
  SecondNextButton,

  useStylesMain,
  useStyleStepIconStyles,
  useStylesStep
} from './styled'

const StyleStepIcon = ({ active, icon }) => {
  const classes = useStyleStepIconStyles()

  return (
    <div className={clsx(classes.root, { [classes.active]: active })}>
      {icon}
    </div>
  )
}

StyleStepIcon.propTypes = {
  active: PropTypes.bool,
  icon: PropTypes.any
}

const StepForm = ({
  steppersData,
  disabledNext,
  disabledConfirm,
  onSubmit,
  onCancel,
  loadingSubmit,
  validateStepForm
}) => {
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()

  // Step controls
  const [steps, setSteps] = useState(0)

  const validateController = async (action) => {
    const isValid = await validateStepForm()

    if (isValid) {
      action()
    }
  }

  // Go to next step
  const handleNext = (event) => {
    event.preventDefault()
    const next = () => setSteps(steps + 1)

    validateController(next)
  }
  // Go back to prev step
  const handlePrev = (event) => {
    event.preventDefault()
    setSteps(steps - 1)
  }
  // Submit action
  const handleSubmit = (event) => {
    event.preventDefault()
    const submit = () => {
      onSubmit()
    }

    validateController(submit)
  }
  // Enables and disables steps
  const handleActiveSteps = (steps) => {
    try {
      if (steppersData.length > 6) {
        throw new Error('This component has a limit of 6 steps')
      }

      return steps
    } catch (error) {
      return error
    }
  }
  // Shows the component and buttons
  const handleStepsBody = (step, loadingSubmit) => {
    return (<>
      { steppersData[step] && steppersData[step].component }

      <GridButtons>
        <BackButtons>
          <Button
            typeButton='outlinedAuxiliary'
            icon='leftArrow'
            onClick={handlePrev}
            disabled={step === 0}
          >
            Back
          </Button>
        </BackButtons>
        <FirstNextButton>
          <Button
            typeButton='outlinedSecondary'
            onClick={onCancel}
          >Cancel</Button>
        </FirstNextButton>
        <SecondNextButton>
          {
            (step === (steppersData.length - 1) || steppersData.length === 1)
              ? <Button
                onClick={handleSubmit}
                disabled={disabledConfirm}
                loading={loadingSubmit}
              >Confirm</Button>
              : <Button
                onClick={handleNext}
                disabled={disabledNext}
              >Next</Button>
          }
        </SecondNextButton>
      </GridButtons>
    </>)
  }

  return (
    <div className={classesMain.root}>
      {
        (steppersData.length > 1) &&
        <Stepper activeStep={handleActiveSteps(steps)}>
          {
            steppersData.map((item, index) => (
              <Step
                key={item.label}
                className={
                  clsx(classesStep.root, { [classesStep.active]: (index === steps) })
                }
              >
                <StepLabel
                  alternativeLabel
                  StepIconComponent={StyleStepIcon}
                >
                  <Typography
                    className={
                      clsx(classesMain.labelContainer, { [classesMain.active]: (index === steps) })
                    }
                  >
                    {item.label}
                  </Typography>
                </StepLabel>
              </Step>
            ))
          }
        </Stepper>
      }
      {
        handleStepsBody(steps, loadingSubmit)
      }
    </div>
  )
}

StepForm.defaultProps = {
  steppersData: [],
  disabledNext: false,
  disabledConfirm: false,
  onSubmit: () => { /** is a callback */ },
  onCancel: () => { /** is a callback */ },
  loadingSubmit: false,
  validateStepForm: () => {}
}

StepForm.propTypes = {
  steppersData: PropTypes.array,
  disabledNext: PropTypes.bool,
  disabledConfirm: PropTypes.bool,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
  loadingSubmit: PropTypes.bool,
  validateStepForm: PropTypes.func
}

export default StepForm
