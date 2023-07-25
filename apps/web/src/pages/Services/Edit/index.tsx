import React, { useEffect } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useServices } from 'src/redux/services'

interface ServiceEditFormProps {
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

const ServiceEditForm = ({ navigate }: ServiceProps) => {
  const { openedService, updateServiceById, resetOpenedServiceData } =
    useServices()

  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<ServiceEditFormProps>({ mode: 'onBlur' })

  const returnToService = () => navigate('../')

  const externalStepValidation = (stepNumber: number) => {
    const formValues = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (
          formValues.environment !== null &&
          formValues.environment.servers.length === 0
        ) {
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

  const onSubmit: SubmitHandler<ServiceEditFormProps> = (formData): void => {
    const service = openedService.data

    if (service) {
      const serviceUpdate: SdkModels.ServiceUpdate = {
        id: service.id,
      }

      updateServiceById(service.id, serviceUpdate)
    }
  }

  const onCancel = () => returnToService()

  const steppers: StepperDataProps<ServiceEditFormProps>[] = [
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
    if (openedService.success) {
      notifySuccess(openedService.success)
      returnToService()
    }

    return () => {
      resetOpenedServiceData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedService.success,
  ])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<ServiceEditFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={openedService.loading}
          error={openedService.error}
          success={openedService.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default ServiceEditForm
