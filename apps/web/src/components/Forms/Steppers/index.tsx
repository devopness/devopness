import React, { useState, useEffect } from 'react'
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

interface StyleStepIconProps {
  active: boolean;
  icon: any;
}

export type StepperDataType = {
  label: string;
  component: JSX.Element;
  fieldsRequired: string[];
}

interface StepFormProps {
  useFormMethods: any;
  steppersData: StepperDataType[];
  onSubmit: Function;
  onCancel: Function;

  disabledNext?: boolean;
  disabledConfirm?: boolean;
  disabledCancel?: boolean;
  submitting: boolean;

  error?: Record<string, any> | any;
  success?: Record<string, any> | any;
  externalStepValidation?: any;
  waitingMode?: boolean;
}

const StyleStepIcon = ({ active, icon }: StyleStepIconProps): JSX.Element => {
  const classes = useStyleStepIconStyles()

  return (
    <div className={clsx(classes.root, { [classes.active]: active })}>
      {icon}
    </div>
  )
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
}: StepFormProps): JSX.Element => {
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()
  /** Step controls */
  const [steps, setSteps] = useState(0)
  const [errors, setErrors] = useState<Record<string, any> | any>(null)

  const { trigger, handleSubmit } = useFormMethods

  const clearAllErrors = (fieldsRequired: string[]) => {
    if (fieldsRequired && errors?.errors) {
      const fieldsErrors = Object.keys(errors?.errors)

      if (!(difference(fieldsErrors, fieldsRequired).length)) {
        setErrors(null)
      }
    }
  }

  const handleExternalStepValidation = (callback: Function) => {
    if (externalStepValidation) {
      if (externalStepValidation(steps)) {
        callback()
      }
    } else {
      callback()
    }
  }

  const validateController = async (action: Function, stepData: StepperDataType) => {
    const isValid = await trigger(stepData.fieldsRequired)

    if (isValid) {
      clearAllErrors(stepData.fieldsRequired)
      handleExternalStepValidation(action)
    }
  }

  const handleCancel = (event: React.FormEvent) => {
    event.preventDefault()
    onCancel()
  }

  const handlePrev = (event: React.FormEvent) => {
    event.preventDefault()
    setSteps(steps - 1)
  }

  const onSubmitValidate = (data: Object) => {
    const submit = () => onSubmit(data)
    validateController(submit, steppersData[steps])
  }

  const handleNext = (event: React.FormEvent) => {
    event.preventDefault()
    const next = () => setSteps(steps + 1)

    validateController(next, steppersData[steps])
  }

  const handleDisplaySteps = (stepCurrent: number) => {
    if (steppersData[stepCurrent]) {
      return steppersData
        .map((step, index) => (
          <DisplayStep
            key={`step${index}`}
            disabled={index !== stepCurrent}
          >
            {step.component}
          </DisplayStep>
        ))
    }
  }

  const handleDisplayAlert = (errors: Record<string, any>) => {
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
      throw new Error('This component has a limit of 6 steps.')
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
                  <StepLabel
                    className='translate'
                    alternativeLabel
                    StepIconComponent={StyleStepIcon}
                  >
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

export default StepForm
