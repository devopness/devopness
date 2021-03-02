import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useServices } from '../../../redux/services'
import { useProjects } from '../../../app/redux/projects'

import { useNotifications } from '../../../hooks/notification'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface ServiceFormProps {
  type: {
    label: string;
    value: SdkModels.ServiceName;
  };
  version: Record<string, string>;
  auto_start: boolean;
  initial_state: SdkModels.ServiceInitialState,
  environment: {
    label: string;
    value: number;
    servers: Array<number>;
  };
}

const ServiceForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const { openedProject } = useProjects()
  const {
    services,
    addServiceToProject,
    resetServicesData,
  } = useServices()

  const { notifySuccess } = useNotifications()

  const useFormMethods = useForm<ServiceFormProps>({ mode: 'onBlur' })

  const externalStepValidation = (stepNumber: number): boolean => {
    const formValues: Record<string, any> = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues?.environment?.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.'
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!'
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (formData: ServiceFormProps): void => {
    const serviceCreate: SdkModels.ServiceCreate = {
      type: formData.type.value,
      auto_start: true,
      initial_state: SdkModels.ServiceInitialState.Started,
      environments: [{
        id: formData.environment.value,
        name: formData.environment.label,
        servers: formData.environment.servers
      }],
      version: formData.version.value,
    }

    addServiceToProject(serviceCreate)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/services/`)
  }

  useEffect(() => {
    setSubmitting(false)

    if (services.success) {
      notifySuccess(services.success)
      navigate(`/projects/${openedProject.data?.id}/services/`)
    }
    return () => {
      resetServicesData()
    }
  }, [services.error, services.success])

  const steppers: StepperDataProps<ServiceFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep useFormContext={useFormContext} />,
      validateFields: ['type', 'version']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='In which environment will the service run?'
        headerSubTitle='Select at least one server for the chosen environment'
        skeletonImage={EMPTY_SERVERS}
        disabledTable={submitting}
      />,
      validateFields: ['environment']
    }
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<ServiceFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          error={services?.error}
          success={services?.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default React.memo(ServiceForm)
