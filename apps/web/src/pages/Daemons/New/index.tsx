import React, { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { ErrorResponseData } from '@devopness/sdk-js/dist/common/Exceptions'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'
import BuildingStep, { SelectOption } from './BuildingStep'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useDaemon } from 'src/services/hooks/daemon/daemon'
import { useEnvironment } from 'src/services/hooks/environment/environment'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

interface DaemonFormProps {
  name: string
  command: string
  working_directory: string
  process_count: number
  run_as_user: SelectOption
  environment: {
    servers: number[]
  }
}

interface DaemonProps {
  projectId: number
  environmentId: number
}

const DaemonForm = ({ projectId, environmentId }: DaemonProps) => {
  const { navigate } = useLocation()
  const { create, isCreating } = useDaemon()
  const { environment } = useEnvironment(environmentId)
  const { notifySuccess } = useNotifications()
  const [errors, setErrors] = useState<ErrorResponseData | undefined>(undefined)
  const useFormMethods = useForm<DaemonFormProps>({ mode: 'onBlur' })

  const onSubmit = (data: DaemonFormProps) => {
    create(
      environmentId,
      {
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

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/daemons/`)
  }

  const steppers: StepperDataProps<DaemonFormProps>[] = [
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
        <Steppers<DaemonFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isCreating}
          error={errors}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default DaemonForm
