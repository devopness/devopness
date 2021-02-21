import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useServices } from '../../../redux/services'
import { useProjects } from '../../../app/redux/projects'

import { useFormError } from '../../../hooks/useFormError'
import { useNotifications } from '../../../hooks/notification'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface ServiceFormProps {
  name: Record<string, SdkModels.ServiceName>;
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
      type: formData.name.value,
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

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep useFormContext={useFormContext} />,
      fieldsRequired: ['name', 'version']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='In which environment will the service run?'
        headerSubTitle='Select at least one server for the chosen environment'
        skeletonImage={EMPTY_SERVERS}
        disabledTable={submitting}
      />,
      fieldsRequired: ['environment']
    }
  ]

  useFormError(services.error, useFormMethods.setError, resetServicesData, false)

  useEffect(() => {
    setSubmitting(false)

    if (services.success) {
      notifySuccess(services.success)
      navigate(`/projects/${openedProject.data?.id}/services/`)
    }
  }, [services.error, services.success])

  useEffect(() => {
    return () => {
      resetServicesData()
    }
  }, [])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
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
