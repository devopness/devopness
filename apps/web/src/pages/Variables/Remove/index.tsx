import React, { useState, useEffect, useRef } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import RemoveStep from './RemoveStep'
import ReviewStep from './ReviewStep'
import { Alert, Container } from 'src/components/Forms'
import LoadingForm from 'src/components/Forms/Loading'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useConfigFile from 'src/services/hooks/configFile'
import useEnvironment from 'src/services/hooks/environment'

interface RemoveVariableFormProps {
  environmentId: string
  variableId: string
}

interface VariableProps {
  variableName: string
  variableConfirmName: string
}

const forwardButton = {
  backgroundColor: getColor('failed50'),
  value: 'remove',
  borderColor: getColor('transparent'),
}

const RemoveVariableForm = ({
  environmentId,
  variableId,
}: RemoveVariableFormProps) => {
  const { navigate, location } = useLocation()
  const [allowNext, setAllowNext] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [error, setError] = useState<string | null>(null)
  const [resourceName, setResourceName] = useState<string>('')
  const {
    isLoading: isLoadingVariable,
    data: variable,
    remove,
    isRemoving,
  } = useConfigFile(Number(variableId))
  const { notifySuccess } = useNotifications()
  const { data: environment, isLoading: isLoadingEnvironment } =
    useEnvironment(environmentId)
  const isFirstRender = useRef(true)

  const useFormMethods = useForm<VariableProps>({
    defaultValues: {
      variableName: undefined,
      variableConfirmName: undefined,
    },
    mode: 'onBlur',
  })

  const updateStep = (step: number) => {
    setCurrentStep(step)
  }

  const watchName = useFormMethods.watch('variableName')
  const watchConfirmName = useFormMethods.watch('variableConfirmName')

  const backToVariableDetails = () => navigate(`../${variableId}`)
  const backToVariableList = () => navigate(`../`)

  const submitForm = async ({ variableName }: Record<string, any>) => {
    await remove(
      Number(variable?.data.id ?? variableId),
      () => {
        notifySuccess(`${variable?.data.key ?? variableName} removed.`)
        backToVariableList()
      },
      () => {
        backToVariableDetails()
      }
    )
  }

  const steppers: StepperDataProps<VariableProps>[] = [
    {
      label: 'Remove',
      component: <RemoveStep />,
      validateFields: ['variableName', 'variableConfirmName'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLastStep = currentStep === steppers.length - 1

  useEffect(() => {
    if (location.pathname.includes('applications')) {
      setResourceName('application')
    }
    if (location.pathname.includes('services')) {
      setResourceName('service')
    }
  }, [location])

  useEffect(() => {
    if (variable?.data?.key) {
      useFormMethods.setValue('variableName', variable.data.key)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variable])

  useEffect(() => {
    setAllowNext(watchConfirmName === watchName)
  }, [watchConfirmName, watchName])

  useEffect(() => {
    if (!isLoadingEnvironment && resourceName) {
      if (
        !environment?.current_user_permissions?.includes(
          `${resourceName}:update`
        )
      ) {
        backToVariableDetails()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [environment, isLoadingEnvironment])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    if (resourceName !== 'service' && resourceName !== 'application') {
      setError(`Resource does not support variables.`)
    } else if (!variable?.data) {
      setError('404 Not found.')
    } else {
      setError(null)
    }
  }, [resourceName, variable?.data, variable])

  return (
    <>
      {isLoadingVariable ? (
        <Container>
          <LoadingForm ariaLabel="loading" />
        </Container>
      ) : (
        <Container noTopMargin>
          {error ? (
            <Alert alertDescription={error} type="error" />
          ) : (
            <FormProvider {...useFormMethods}>
              <Steppers<VariableProps>
                useFormMethods={useFormMethods}
                steppersData={steppers}
                onSubmit={submitForm}
                submitting={isRemoving}
                onCancel={backToVariableDetails}
                disabledNext={!allowNext}
                updateCurrentStep={updateStep}
                forwardButton={isLastStep ? forwardButton : undefined}
              />
            </FormProvider>
          )}
        </Container>
      )}
    </>
  )
}

export default RemoveVariableForm
