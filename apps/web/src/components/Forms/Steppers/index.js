import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import difference from 'lodash/difference'

import clsx from 'clsx'
import Step from '@material-ui/core/Step'
import Typography from '@material-ui/core/Typography'

import Button from '../Button'
import Alert from '../Alert'

import {
  GridButtons,
  Stepper,
  StepLabel,
  PreviousButtons,
  CancelButton,
  NextAndConfirmButton,
  DisplayStep,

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
  disabledCancel,
  submitting,
  useFormMethods,
  error,
  success,
  externalStepValidation,
  waitingMode,
}) => {
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()
  /** Step controls */
  const [steps, setSteps] = useState(0)
  const [errors, setErrors] = useState(null)

  const { trigger, handleSubmit } = useFormMethods

  const clearAllErrors = (fieldsRequired) => {
    if (fieldsRequired && errors?.errors) {
      const fieldsErrors = Object.keys(errors?.errors)

      if (!(difference(fieldsErrors, fieldsRequired).length)) {
        setErrors(null)
      }
    }
  }

  const handleExternalStepValidation = (callback) => {
    if (externalStepValidation) {
      if (externalStepValidation(steps)) {
        callback()
      }
    } else {
      callback()
    }
  }

  const validateController = async (action, stepData) => {
    const isValid = await trigger(stepData.fieldsRequired)

    if (isValid) {
      clearAllErrors(stepData.fieldsRequired)
      handleExternalStepValidation(action)
    }
  }

  const handleCancel = (event) => {
    event.preventDefault()
    onCancel()
  }

  const handlePrev = (event) => {
    event.preventDefault()
    setSteps(steps - 1)
  }

  const onSubmitValidate = (data) => {
    const submit = () => onSubmit(data)
    validateController(submit, steppersData[steps])
  }

  const handleNext = (event) => {
    event.preventDefault()
    const next = () => setSteps(steps + 1)

    validateController(next, steppersData[steps])
  }

  const handleDisplaySteps = (stepCurrent) => {
    if (steppersData[stepCurrent]) {
      return steppersData
        .map((step, index) => (
          <DisplayStep key={`step${index}`} disabled={index !== stepCurrent}>
            {step.component}
          </DisplayStep>
        ))
    }
  }

  const handleDisplayAlert = (errors) => {
    if (errors && errors?.message) {
      return (<Alert type='error' alertDescription={errors?.message} />)
    }
  }

  const handleNextAndConfirmButton = () => {
    const numberSteps = steppersData.length
    const isLastStep = ((steps + 1) === numberSteps || numberSteps === 1)

    const confirmButton = <Button key='confirm' alingEnd type='submit' disabled={disabledConfirm || submitting} loading={submitting} >Confirm</Button>
    const waitingButton = <Button key='waiting' alingEnd type='button' disabled loading >Waiting</Button>

    const waitingOrConfirmButton = waitingMode ? waitingButton : confirmButton

    const nextButton = <Button key='next' alingEnd type='button' onClick={(event) => handleNext(event)} disabled={disabledNext} >Next</Button>

    const buttonElement = isLastStep
      ? waitingOrConfirmButton
      : nextButton

    return buttonElement
  }

  useEffect(() => {
    if (error?.message) {
      setSteps(0)
      setErrors(error)
    } else if (success !== null) {
      setErrors(null)
    }
  }, [error, success])

  useEffect(() => {
    if (steppersData.length > 6) {
      return new Error('This component has a limit of 6 steps.')
    }
  }, [])

  return (
    <div className={classesMain.root}>
      <form onSubmit={handleSubmit(onSubmitValidate)}>
        {
          (steppersData.length > 1) &&
          <Stepper activeStep={steps}>
            {
              steppersData.map((item, index) => (
                <Step
                  key={index}
                  className={
                    clsx(classesStep.root, { [classesStep.active]: (index === steps) })
                  }
                >
                  <StepLabel alternativeLabel StepIconComponent={StyleStepIcon} >
                    <Typography
                      className={
                        clsx(classesMain.labelContainer, {
                          [classesMain.active]: (index === steps)
                        })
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

        {/* general error alert area */}
        {handleDisplayAlert(errors)}

        {/* Steps body area */}
        {handleDisplaySteps(steps)}

        {/* Button area */}
        <GridButtons>
          <NextAndConfirmButton>
            {handleNextAndConfirmButton()}
          </NextAndConfirmButton>
          <CancelButton>
            <Button
              key='cancel'
              type='button'
              buttonType='outlinedSecondary'
              onClick={(event) => handleCancel(event)}
              disabled={disabledCancel || submitting}
            >Cancel</Button>
          </CancelButton>
          <PreviousButtons>
            {
              (steps > 0) &&
              <Button
                key='back'
                type='button'
                buttonType='outlinedAuxiliary'
                icon='leftArrow'
                onClick={(event) => handlePrev(event)}
                disabled={submitting}
              >
                Previous
              </Button>
            }
          </PreviousButtons>
        </GridButtons>
      </form>
    </div>
  )
}

StepForm.defaultProps = {
  steppersData: [],
  onSubmit: () => { },
  onCancel: () => { },
  disabledNext: false,
  disabledConfirm: false,
  disabledCancel: false,
  submitting: false,
  waitingMode: false,
}

StepForm.propTypes = {
  useFormMethods: PropTypes.any,
  steppersData: PropTypes.array,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,

  disabledNext: PropTypes.bool,
  disabledConfirm: PropTypes.bool,
  disabledCancel: PropTypes.bool,
  submitting: PropTypes.bool,

  error: PropTypes.any,
  success: PropTypes.any,
  externalStepValidation: PropTypes.any,
  waitingMode: PropTypes.bool,
}

export default StepForm
