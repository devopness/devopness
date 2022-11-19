import React, { useState, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { ErrorResponseData } from '@devopness/sdk-js/dist/common/Exceptions'

import BuildingStep, { SelectOption } from './BuildingStep'
import { useDaemons } from 'src/app/redux/daemons'
import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useEnvironments } from 'src/redux/environments'
import { useDaemon } from 'src/services/hooks/daemon/daemon'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

interface EditDaemonFormProps {
  name: string
  command: string
  working_directory: string
  process_count: number
  run_as_user: SelectOption
  environment: {
    servers: number[]
  }
}

interface EditDaemonProps {
  projectId: number
  environmentId: number
  daemonId: number
}

const EditDaemon = ({
  projectId,
  environmentId,
  daemonId,
}: EditDaemonProps) => {
  const { navigate } = useLocation()
  const { environment } = useEnvironment(environmentId)
  const { update, isUpdating, daemon } = useDaemon(daemonId)
  const [errors, setErrors] = useState<ErrorResponseData | undefined>(undefined)
  const { notifySuccess } = useNotifications()
  const useFormMethods = useForm<EditDaemonFormProps>({ mode: 'onBlur' })

  const handleCancel = () => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/daemons/${daemonId}/`
    )
  }

  const handleSubmit = (data: EditDaemonFormProps) => {
    update(
      daemonId,
      {
        id: daemonId,
        name: data.name,
        command: data.command,
        working_directory: data.working_directory,
        process_count: data.process_count,
        run_as_user: data.run_as_user.value,
        servers: data.environment.servers,
      },
      ({ actionId }) => {
        notifySuccess(`${data.name} created.`)
        navigate(`/actions/${actionId}/`)
      },
      (err: ErrorResponseData) => {
        setErrors(err)
      }
    )
  }

  const steppers: StepperDataProps<EditDaemonFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'name',
        'command',
        'working_directory',
        'run_as_user',
        'process_count',
      ],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Daemons"
          openedEnvironment={environment!}
          listSelectedServers={daemon?.servers.map((server) => server.id)}
        />
      ),
      validateFields: ['environment'],
    },
  ]

  const externalStepValidation = (step: number) => {
    const { environment } = useFormMethods.getValues()

    switch (step) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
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

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<EditDaemonFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitting={isUpdating}
          error={errors}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditDaemon
