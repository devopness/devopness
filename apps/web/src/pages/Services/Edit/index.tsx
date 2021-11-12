import React, { useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useServices } from 'src/redux/services'
import { useEnvironments } from 'src/redux/environments'

import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'

import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'

import BuildingStep from './BuildingStep'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

interface ServiceEditFormProps {
  type: {
    label: string
    value: SdkModels.ServiceName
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
}

const ServiceEditForm = ({ projectId, environmentId }: ServiceProps) => {
  const { navigate } = useLocation()
  const {
    openedService,
    updateServiceById,
    resetOpenedServiceData,
  } = useServices()
  const { openedEnvironment } = useEnvironments()

  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<ServiceEditFormProps>({ mode: 'onBlur' })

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

  const onSubmit = (formData: ServiceEditFormProps): void => {
    const service = openedService.data

    if (service) {
      const serviceUpdate: SdkModels.ServiceUpdate = {
        id: service.id,
        environments: [
          {
            id: formData.environment.value,
            name: formData.environment.label,
            servers: formData.environment.servers,
          },
        ],
      }

      updateServiceById(service.id, serviceUpdate)
    }
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/services/`)
  }

  const listSelectedServers = useMemo((): number[] => {
    const service = openedService.data

    if (service) {
      const listSelectedServers = service.servers.map(({ id }) => id)
      return listSelectedServers
    }
    return []
  }, [openedService.data])

  const steppers: StepperDataProps<ServiceEditFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: ['type', 'version'],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Services"
          openedEnvironment={openedEnvironment.data}
          listSelectedServers={listSelectedServers}
        />
      ),
      validateFields: ['environment'],
    },
  ]

  useEffect(() => {
    if (openedService.success) {
      notifySuccess(openedService.success)
      if (openedService.actionId) {
        navigate(`/actions/${openedService.actionId}/`)
      }
    }

    return () => {
      resetOpenedServiceData()
    }
  }, [openedService.success, openedService.actionId])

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
