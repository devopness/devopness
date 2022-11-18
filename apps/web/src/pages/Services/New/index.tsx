import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useEnvironments } from 'src/redux/environments'
import { useServices } from 'src/redux/services'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

interface ServiceFormProps {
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

const ServiceForm = ({ projectId, environmentId }: ServiceProps) => {
  const { navigate } = useLocation()
  const { services, addServiceToProject, resetServicesData } = useServices()
  const { openedEnvironment } = useEnvironments()

  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<ServiceFormProps>({ mode: 'onBlur' })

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

  const onSubmit = (formData: ServiceFormProps): void => {
    const serviceCreate: SdkModels.ServiceProjectCreate = {
      type: formData.type.value,
      auto_start: true,
      initial_state: SdkModels.ServiceInitialState.Started,
      environments: [
        {
          id: formData.environment.value,
          name: formData.environment.label,
          servers: formData.environment.servers,
        },
      ],
      version: formData.version.value,
    }

    addServiceToProject(serviceCreate)
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/services/`)
  }

  const steppers: StepperDataProps<ServiceFormProps>[] = [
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
        />
      ),
      validateFields: ['environment'],
    },
  ]

  useEffect(() => {
    if (services.success) {
      notifySuccess(services.success)
      if (services.actionId) {
        navigate(`/actions/${services.actionId}/`)
      }
    }

    return () => {
      resetServicesData()
    }
  }, [services.success, services.actionId])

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
