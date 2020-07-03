import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import difference from 'lodash/difference'

import clsx from 'clsx'
import Step from '@material-ui/core/Step'
import Typography from '@material-ui/core/Typography'

import Button from '../Buttons'
import Alert from '../Alert'

import {
  GridButtons,
  Stepper,
  StepLabel,
  BackButtons,
  FirstNextButton,
  SecondNextButton,
  ControllStep,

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
  onSubmit,
  onCancel,
  disabledNext,
  disabledConfirm,
  submitting,
  triggerValidation,
  handleSubmit,
  error,
  success,
}) => {
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()
  // Step controls
  const [steps, setSteps] = useState(0)
  const [errors, setErrors] = useState(null)

  const clearAllErrors = (fieldsRequired) => {
    if (fieldsRequired && errors?.errors) {
      const fieldsErrors = Object.keys(errors?.errors)

      if (!(difference(fieldsErrors, fieldsRequired).length)) {
        setErrors(null)
      }
    }
  }

  const validateController = async (action, stepData) => {
    const isValid = await triggerValidation(stepData.fieldsRequired)

    if (isValid) {
      clearAllErrors(stepData.fieldsRequired)
      action()
    }
  }

  // Go to next step
  const handleNext = (event) => {
    event.preventDefault()
    const next = () => setSteps(steps + 1)
    validateController(next, steppersData[steps])
  }

  // Go back to prev step
  const handlePrev = (event) => {
    event.preventDefault()
    setSteps(steps - 1)
  }

  const handleCancel = (event) => {
    event.preventDefault()
    onCancel()
  }

  // Submit action
  const onSubmitValidate = (data) => {
    const submit = () => onSubmit(data)

    validateController(submit, steppersData[steps])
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
  const handleStepsBody = (stepCurr) => {
    if (steppersData[stepCurr]) {
      return steppersData
        .map((step, index) => {
          return (<ControllStep disabled={index !== stepCurr}>{step.component}</ControllStep>)
        })
    }
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      handleNext(event)
    }
  }

  useEffect(() => {
    if (error?.message) {
      setSteps(0)
      setErrors(error)
    } else if (success !== null) {
      setErrors(null)
    }
  }, [error, success])

  return (
    <div className={classesMain.root}>
      <form
        onSubmit={handleSubmit(onSubmitValidate)}
        onKeyPress={handleKeyPress}
      >
        {
          (steppersData.length > 1) &&
          <Stepper activeStep={handleActiveSteps(steps)}>
            {
              steppersData.map((item, index) => (
                <Step
                  key={index}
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
        {/* general error alert */}
        { errors && errors.message && <Alert type='error' alertDescription={errors.message} /> }
        {/* Steps body */}
        { handleStepsBody(steps, submitting) }
        <GridButtons>
          <BackButtons>
            {
              (steps > 0) &&
              <Button
                typeButton='outlinedAuxiliary'
                icon='leftArrow'
                onClick={handlePrev}
                disabled={submitting}
              >
                Back
              </Button>
            }
          </BackButtons>
          <FirstNextButton>
            <Button
              typeButton='outlinedSecondary'
              onClick={handleCancel}
            >Cancel</Button>
          </FirstNextButton>
          <SecondNextButton>
            {
              (steps === (steppersData.length - 1) || steppersData.length === 1)
                ? <Button
                  alingEnd
                  type='submit'
                  disabled={disabledConfirm}
                  loading={submitting}
                >Confirm</Button>
                : <Button
                  alingEnd
                  onClick={handleNext}
                  disabled={disabledNext}
                >Next</Button>
            }
          </SecondNextButton>
        </GridButtons>
      </form>
    </div>
  )
}

StepForm.defaultProps = {
  steppersData: [],
  onSubmit: () => { /** is a callback */ },
  onCancel: () => { /** is a callback */ },
  disabledNext: false,
  disabledConfirm: false,
  submitting: false,
  triggerValidation: () => {}
}

StepForm.propTypes = {
  steppersData: PropTypes.array,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
  disabledNext: PropTypes.bool,
  disabledConfirm: PropTypes.bool,
  submitting: PropTypes.bool,
  triggerValidation: PropTypes.func,
  handleSubmit: PropTypes.func,
  error: PropTypes.any,
  success: PropTypes.any,
}

export default StepForm
