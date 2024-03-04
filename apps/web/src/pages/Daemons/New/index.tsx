import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'

import { Container } from '../../../components/Forms'
import type { StepperDataProps } from '../../../components/Forms/Steppers'
import Steppers from '../../../components/Forms/Steppers'
import type { SelectOption } from './BuildingStep'
import { BuildingStep } from './BuildingStep'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useDaemon } from 'src/services/hooks/daemon/daemon'
import { joinPaths } from 'src/utils/joinPaths'
import { isValidAction } from 'src/utils/type-guards'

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

function DaemonForm({ projectId, environmentId }: DaemonProps) {
  const { navigate } = useLocation()
  const { create, isCreating } = useDaemon()
  const { notifySuccess } = useNotifications()
  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const useFormMethods = useForm<DaemonFormProps>({ mode: 'onBlur' })
  const returnToDaemons = () =>
    navigate(`/projects/${projectId}/environments/${environmentId}/daemons/`)

  const onSubmit: SubmitHandler<DaemonFormProps> = (data) => {
    create(
      environmentId,
      {
        name: data.name,
        command: data.command,
        working_directory: data.working_directory,
        process_count: data.process_count,
        run_as_user: data.run_as_user.value,
      },
      ({ actionId }) => {
        notifySuccess(`${data.name} created.`)
        if (isValidAction(actionId)) {
          navigate(
            joinPaths([
              '/',
              'actions',
              String(actionId) as ':actionId',
            ])
          )
        } else {
          returnToDaemons()
        }
      },
      (err) => {
        setErrors(err)
      }
    )
  }

  const onCancel = () => returnToDaemons()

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

export { DaemonForm }
