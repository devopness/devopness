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
  submitting,
  /** react hook form */
  triggerValidation,
  handleSubmit,
  error,
  success,
}) => {
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()
  /** Step controls */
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

  const handleNext = (event) => {
    event.preventDefault()
    const next = () => setSteps(steps + 1)

    validateController(next, steppersData[steps])
  }

  const handlePrev = (event) => {
    event.preventDefault()
    setSteps(steps - 1)
  }

  const handleCancel = (event) => {
    event.preventDefault()
    onCancel()
  }

  const onSubmitValidate = (data) => {
    const submit = () => onSubmit(data)

    validateController(submit, steppersData[steps])
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      handleNext(event)
    }
  }

  const handleDisplaySteps = (stepCurrent) => {
    if (steppersData[stepCurrent]) {
      return steppersData
        .map((step, index) => (<>
          <DisplayStep disabled={index !== stepCurrent}>
            {step.component}
          </DisplayStep>
        </>))
    }
  }

  const handleDisplayAlert = (errors) => {
    if (errors && errors?.message) {
      return (<Alert type='error' alertDescription={errors?.message} />)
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

  useEffect(() => {
    if (steppersData.length > 6) {
      return new Error('This component has a limit of 6 steps.')
    }
  }, [])

  return (
    <div className={classesMain.root}>
      <form
        onSubmit={handleSubmit(onSubmitValidate)}
        onKeyPress={handleKeyPress}
      >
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
        { handleDisplayAlert(errors) }

        {/* Steps body area */}
        { handleDisplaySteps(steps) }

        {/* Button area */}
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
          <CancelButton>
            <Button
              typeButton='outlinedSecondary'
              onClick={handleCancel}
              disabled={submitting}
            >Cancel</Button>
          </CancelButton>
          <NextAndConfirmButton>
            {
              ((steps + 1) === steppersData.length || steppersData.length === 1)
                ? <Button alingEnd type='submit' disabled={disabledConfirm} loading={submitting} >Confirm</Button>
                : <Button alingEnd onClick={handleNext} disabled={disabledNext} >Next</Button>
            }
          </NextAndConfirmButton>
        </GridButtons>
      </form>
    </div>
  )
}

StepForm.defaultProps = {
  steppersData: [],
  onSubmit: () => {},
  onCancel: () => {},
  disabledNext: false,
  disabledConfirm: false,
  submitting: false,
}

StepForm.propTypes = {
  steppersData: PropTypes.array.required,
  onSubmit: PropTypes.func.required,
  onCancel: PropTypes.func.required,

  disabledNext: PropTypes.bool,
  disabledConfirm: PropTypes.bool,
  submitting: PropTypes.bool,

  triggerValidation: PropTypes.any.required,
  handleSubmit: PropTypes.any.required,
  error: PropTypes.any,
  success: PropTypes.any,
}

export default StepForm
