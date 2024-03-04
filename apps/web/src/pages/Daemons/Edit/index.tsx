import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'

import type { SelectOption } from './BuildingStep'
import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useDaemon } from 'src/services/hooks/daemon/daemon'
import { joinPaths } from 'src/utils/joinPaths'
import { isValidAction } from 'src/utils/type-guards'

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

function EditDaemon({ projectId, environmentId, daemonId }: EditDaemonProps) {
  const { navigate } = useLocation()
  const { update, isUpdating } = useDaemon(daemonId)
  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const { notifySuccess } = useNotifications()
  const useFormMethods = useForm<EditDaemonFormProps>({ mode: 'onBlur' })
  const returnToDaemon = () =>
    navigate(
      `/projects/${projectId}/environments/${environmentId}/daemons/${daemonId}/`
    )

  const handleCancel = () => returnToDaemon()

  const handleSubmit: SubmitHandler<EditDaemonFormProps> = (data) => {
    update(
      daemonId,
      {
        id: daemonId,
        name: data.name,
        command: data.command,
        working_directory: data.working_directory,
        process_count: data.process_count,
        run_as_user: data.run_as_user.value,
      },
      ({ actionId }) => {
        notifySuccess(`${data.name} edited.`)
        if (isValidAction(actionId)) {
          navigate(
            joinPaths([
              '/',
              'actions',
              String(actionId) as ':actionId',
            ])
          )
        } else {
          returnToDaemon()
        }
      },
      (err) => {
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
