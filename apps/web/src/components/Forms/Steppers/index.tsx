'use client'

import { useEffect, useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import type { ButtonProps } from '@devopness/ui-react'
import Step from '@material-ui/core/Step'
import Typography from '@material-ui/core/Typography'
import clsx from 'clsx'
import type {
  FieldName,
  FieldValues,
  SubmitHandler,
  UnpackNestedValue,
  UseFormMethods,
} from 'react-hook-form'
import Alert from 'src/app/_components/Alert'
import Button from 'src/app/_components/Button'
import { Analytics } from 'src/helpers/Analytics'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import useFormError from 'src/hooks/useFormError'
import { isDefined } from 'src/utils/type-guards'

import {
  CancelButton,
  DisplayStep,
  GridButtons,
  NextAndConfirmButton,
  PreviousButtons,
  StepLabel,
  Stepper,
  useStylesMain,
  useStylesStep,
  useStyleStepIconStyles,
  WrapperButton,
} from './styled'

interface StyleStepIconProps {
  active: boolean
  icon: any
}

interface StepperDataProps<T extends FieldValues> {
  /**
   * This property receives a description below the stage number,
   * helping to identify the stage of the form.
   */
  label: string
  /**
   * This property receives the component responsible for the step. The code
   * snippet in which it forms part of the form.
   */
  component: JSX.Element
  /**
   * This property, which receives a list of field names that make up part of
   * each step of the form, is used to validate the fields for each step.
   */
  validateFields: readonly FieldName<T>[]
}

interface StepFormProps<T extends FieldValues> {
  /** [!] The features of this property belong to the `useForm` method
   *
   * This property is used to receive the methods and values that make up the
   * context of the form.
   */
  useFormMethods: UseFormMethods<T>
  /**
   * This property is used to receive the list of steps in the form.
   */
  steppersData: StepperDataProps<T>[]
  /**
   * This method is used for the submission of the form.
   */
  onSubmit: (formData: UnpackNestedValue<T>) => void
  /**
   * This method is used to cancel the form.
   */
  onCancel: () => void
  /**
   * This property is used to disable the `Next` button.
   */
  disabledNext?: boolean
  /**
   * This property is used to disable the `confirmation` button.
   */
  disabledConfirm?: boolean
  /**
   * This property is used to disable the `Cancel` button.
   */
  disabledCancel?: boolean
  /**
   * This property is used to hide the Cancel button
   */
  hiddenCancelButton?: boolean
  /**
   * This property informs the component that the form has been submitted,
   * and blocks the buttons to prevent any user action during the process.
   */
  submitting: boolean
  /**
   * This property receives the error object returned by the Devopness SDK.
   */
  error: SdkExceptions.ErrorResponseData | null
  /**
   * This property receives the success object returned by the Devopness SDK.
   */
  success?: any
  /**
   * This property is an external validation method, which can be used together
   * with the `validateFields` property that is informed within each step of the
   * form, its purpose is to assist the validation of dynamic inputs for each step,
   * which have some type of specific validation .
   */
  externalStepValidation?: (step: number) => boolean
  /**
   * This property informs the component that the form will not be issued,
   * until something is resolved. Its behavior shows the user a button
   * disabled with a charging effect.
   */
  waitingMode?: boolean

  confirmButton?: {
    backgroundColor?: string
    value: string
    borderColor?: string
  }
  forwardButton?: {
    backgroundColor: string
    value: string
    borderColor: string
  }
  updateCurrentStep?(step: number): void

  /**
   * This property enables a Analytics.trackActionEvent call
   * for buttons and form events: prev, next, submit and error.
   */
  trackEvents?: boolean
}

function StyleStepIcon({ active, icon }: StyleStepIconProps): JSX.Element {
  const classes = useStyleStepIconStyles()

  return (
    <div
      className={clsx(classes.root, {
        [classes.active]: active,
      })}
    >
      {icon}
    </div>
  )
}

/**
 * Stepper component styled Form Action Button (e.g Confirm, Cancel, ...)
 *
 * @deprecated use Stepper instead of html form
 */
function FormActionButton(props: Omit<ButtonProps, 'noMargin'>) {
  return (
    <WrapperButton>
      <Button
        {...props}
        noMargin
        style={{
          borderWidth: '1px',
        }}
      />
    </WrapperButton>
  )
}

function StepForm<T extends FieldValues>({
  steppersData,
  onSubmit,
  onCancel,
  disabledNext,
  disabledConfirm,
  disabledCancel,
  hiddenCancelButton,
  submitting,
  useFormMethods,
  error,
  success,
  externalStepValidation,
  waitingMode,
  forwardButton,
  confirmButton: confirmButtonParam,
  updateCurrentStep,
  trackEvents,
}: StepFormProps<T>): JSX.Element {
  const isSingleStep = steppersData.length === 1
  const classesMain = useStylesMain()
  const classesStep = useStylesStep()
  /** Step controls */
  const [
    stepCurrent,
    setStepCurrent,
  ] = useState<number>(0)
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(error)
  const [
    fieldList,
    setFieldList,
  ] = useState<string[]>([])
  const [
    stepWithError,
    setStepWithError,
  ] = useState<boolean>(false)

  const hasSomeInputError =
    Object.keys(useFormMethods.formState.errors).length > 0

  useFormError(error, useFormMethods.setError, fieldList)

  useEffect(() => {
    Analytics.trackActionEvent('Form Event', {
      step_name: steppersData[stepCurrent].label,
      event_name: 'Show Step',
    })
    updateCurrentStep && updateCurrentStep(stepCurrent)
  }, [
    stepCurrent,
    updateCurrentStep,
  ])

  const getStepFields = () => {
    const currentStepData = steppersData[stepCurrent]
    // This check is necessary to prevent a TypeError if the step data is unexpectedly undefined.
    // This can happen if 'steppersData' changes structure (e.g., a step is removed)
    // while 'stepCurrent' still points to an old, now invalid, index.
    // Returning an empty array ensures the form validation process continues safely.
    if (!currentStepData) {
      return []
    }

    const { validateFields }: StepperDataProps<T> = currentStepData

    const stepFields: any[] = validateFields.filter((fieldName) =>
      fieldList.includes(fieldName)
    )

    return stepFields
  }

  const getStepFieldsError = (stepFields: string[]) => {
    const listKeysError = Object.keys(useFormMethods.formState.errors)

    const verifyStepFieldsError = listKeysError.filter((fieldName) =>
      stepFields.includes(fieldName)
    )

    return verifyStepFieldsError
  }

  const handleActionButtonInErrorStep = () => {
    const stepFields = getStepFields()
    const stepFieldsError: string[] = getStepFieldsError(stepFields)

    setStepWithError(stepFieldsError.length > 0)
  }

  const validateFormBeforeExecuteAction = async (action: () => void) => {
    const stepFields = getStepFields()
    let isValid = await useFormMethods.trigger(stepFields)

    if (isValid && externalStepValidation) {
      isValid = externalStepValidation(stepCurrent)
    }

    if (isValid) {
      action()
    }
  }

  const handleCancel = () => {
    if (trackEvents) {
      Analytics.trackActionEvent('Form Event', {
        step_name: steppersData[stepCurrent].label,
        event_name: 'Cancel Form',
      })
    }
    onCancel()
  }

  const handlePrev = () => {
    if (trackEvents) {
      Analytics.trackActionEvent('Form Event', {
        step_name: steppersData[stepCurrent].label,
        event_name: 'Previous Step',
      })
    }
    setStepCurrent((stepCurrent) => stepCurrent - 1)
  }

  const onSubmitValidate: SubmitHandler<T> = (data: UnpackNestedValue<T>) => {
    const submit = () => {
      onSubmit(data)
      if (trackEvents) {
        Analytics.trackActionEvent('Form Submitted', {
          page_title: document.title,
        })
      }
    }
    validateFormBeforeExecuteAction(submit)
  }

  const handleNext = () => {
    if (trackEvents) {
      Analytics.trackActionEvent('Form Event', {
        step_name: steppersData[stepCurrent].label,
        event_name: 'Next Step',
      })
    }
    const next = () => setStepCurrent((stepCurrent: number) => stepCurrent + 1)
    validateFormBeforeExecuteAction(next)
  }

  const handleDisplaySteps = (stepCurrent: number) => {
    if (steppersData[stepCurrent]) {
      return steppersData.map((step, index) => (
        <DisplayStep
          key={`step${index}`}
          disabled={index !== stepCurrent}
          data-testid={`step${index + 1}`}
        >
          {step.component}
        </DisplayStep>
      ))
    }
  }

  const handleNextAndConfirmButton = () => {
    const numberSteps = steppersData.length
    const isLastStep = stepCurrent + 1 === numberSteps || numberSteps === 1
    const confirmButton = (
      <FormActionButton
        key="confirm"
        type="submit"
        disabled={stepWithError || disabledConfirm || submitting}
        loading={submitting}
        backgroundColor={
          confirmButtonParam?.backgroundColor || forwardButton?.backgroundColor
        }
        borderColor={
          confirmButtonParam?.borderColor || forwardButton?.borderColor
        }
      >
        {confirmButtonParam?.value || forwardButton?.value || 'Confirm'}
      </FormActionButton>
    )
    const waitingButton = (
      <FormActionButton
        key="waiting"
        type="button"
        disabled
        loading
      >
        Waiting
      </FormActionButton>
    )

    const waitingOrConfirmButton = waitingMode ? waitingButton : confirmButton
    const nextButton = (
      <FormActionButton
        key="next"
        type="button"
        onClick={handleNext}
        disabled={stepWithError || disabledNext}
        buttonType="Default"
        backgroundColor={forwardButton?.backgroundColor}
        borderColor={forwardButton?.borderColor}
      >
        {forwardButton?.value || 'Next'}
      </FormActionButton>
    )

    const buttonElement = isLastStep ? waitingOrConfirmButton : nextButton

    return buttonElement
  }

  const handleDisplayAlertError = (errors: SdkExceptions.ErrorResponseData) => {
    if (errors?.message) {
      const nonFormFieldErrorsMessage = isDefined(errors.errors)
        ? Object.entries(errors.errors)
            .filter(
              ([
                key,
              ]) => !fieldList.includes(key)
            )
            .map(
              ([
                key,
                errors,
              ]) => (
                <>
                  {key}: {errors.join(', ')}
                  <br />
                </>
              )
            )
        : undefined
      if (trackEvents) {
        Analytics.trackActionEvent('Form Error', {
          page_title: document.title,
          step_name: steppersData[stepCurrent].label,
          error_message: errors.message || 'An error occurred!',
        })
      }
      return (
        <Alert
          type="error"
          alertDescription={
            <>
              {errors.message}
              {isDefined(nonFormFieldErrorsMessage) ? (
                <>
                  <br />
                  {nonFormFieldErrorsMessage}
                </>
              ) : (
                <></>
              )}
            </>
          }
        />
      )
    }
  }

  const handleRedirectToStepWithError = (
    error: SdkExceptions.ErrorResponseData
  ) => {
    if (error?.errors) {
      for (const key in error.errors) {
        const splittedName = key.split('.')
        const parsedName = splittedName[splittedName.length - 1] as FieldName<T>

        if (fieldList.includes(parsedName)) {
          /**
           * Default return value of Array.findIndex when no element is found.
           */
          const ELEMENT_NOT_FOUND = -1
          const index = steppersData.findIndex((step) =>
            step.validateFields.includes(parsedName)
          )
          if (index > ELEMENT_NOT_FOUND) {
            setStepCurrent(index)
          }
          break
        }
      }
    }
  }

  useEffect(() => {
    handleActionButtonInErrorStep()
  }, [
    useFormMethods.formState,
    stepCurrent,
  ])

  useEffect(() => {
    if (error !== null) {
      handleRedirectToStepWithError(error)
      setFormError(error)
    } else if (success !== null) {
      setFormError(null)
    } else if (!hasSomeInputError) {
      setFormError(null)
    }
  }, [
    error,
    success,
    hasSomeInputError,
  ])

  useEffect(() => {
    if (steppersData.length > 6) {
      throw new Error('This component has a limit of 6 steps.')
    } else {
      const fieldList: string[] = Object.keys(useFormMethods.getValues())
      setFieldList(fieldList)
    }
  }, [
    steppersData,
  ])

  return (
    <div className={classesMain.root}>
      <form onSubmit={useFormMethods.handleSubmit(onSubmitValidate)}>
        {
          <ConditionalComponent condition={!isSingleStep}>
            <Stepper activeStep={stepCurrent}>
              {steppersData.map((item, index) => (
                <Step
                  key={`step${index}`}
                  className={clsx(classesStep.root, {
                    [classesStep.active]: index === stepCurrent,
                  })}
                >
                  <StepLabel
                    className="translate"
                    alternativeLabel
                    StepIconComponent={StyleStepIcon}
                  >
                    <Typography
                      className={clsx(classesMain.labelContainer, {
                        [classesMain.active]: index === stepCurrent,
                      })}
                    >
                      {item.label}
                    </Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </ConditionalComponent>
        }

        {/* general error alert area */}
        {formError !== null && handleDisplayAlertError(formError)}

        {/* Steps body area */}
        {handleDisplaySteps(stepCurrent)}

        {/* Button area */}
        <GridButtons>
          <NextAndConfirmButton>
            {handleNextAndConfirmButton()}
          </NextAndConfirmButton>
          <CancelButton hiddenButton={hiddenCancelButton}>
            <FormActionButton
              key="cancel"
              type="button"
              buttonType="outlinedSecondary"
              onClick={handleCancel}
              disabled={disabledCancel || submitting}
            >
              Cancel
            </FormActionButton>
          </CancelButton>
          <PreviousButtons>
            {stepCurrent > 0 && (
              <FormActionButton
                key="back"
                type="button"
                buttonType="outlinedAuxiliary"
                icon="arrowLeft"
                onClick={handlePrev}
                disabled={submitting}
              >
                Previous
              </FormActionButton>
            )}
          </PreviousButtons>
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
  disabledCancel: false,
  submitting: false,
  waitingMode: false,
  error: null,
  success: null,
  trackEvents: true,
}

export { FormActionButton }
export type { StepperDataProps }
export default StepForm
