import React, { useEffect } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useServices } from 'src/redux/services'

interface ServiceFormProps {
  type: {
    label: string
    value: SdkModels.ServiceType
  }
  version: Record<string, string>
  auto_start: boolean
  initial_state: SdkModels.ServiceInitialState
  environment: {
    label: string
    value: number
    servers: Array<number>
  }
}

interface ServiceProps {
  projectId: number
  environmentId: number
  navigate: NavigateFn
}

const ServiceForm = ({ environmentId, navigate }: ServiceProps) => {
  const { services, addService, resetServicesData } = useServices()

  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<ServiceFormProps>({ mode: 'onBlur' })

  const returnToServices = () => navigate('../')

  const externalStepValidation = (stepNumber: number): boolean => {
    const formValues: ServiceFormProps = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues.environment.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.',
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!',
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit: SubmitHandler<ServiceFormProps> = (formData): void => {
    const serviceCreate: SdkModels.ServiceEnvironmentCreate = {
      type: formData.type.value,
      auto_start: true,
      initial_state: SdkModels.ServiceInitialState.Started,
      version: formData.version.value,
    }

    addService(serviceCreate, environmentId)
  }

  const onCancel = () => returnToServices()

  const steppers: StepperDataProps<ServiceFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'type',
        'version',
      ],
    },
  ]

  useEffect(() => {
    if (services.success) {
      notifySuccess(services.success)
      returnToServices()
    }

    return () => {
      resetServicesData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    services.success,
  ])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<ServiceFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={services.loading}
          error={services.error}
          success={services.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default ServiceForm
