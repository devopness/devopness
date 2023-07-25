import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import type { SelectOption } from './BuildingStep'
import BuildingStep from './BuildingStep'
import { Container, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useCronJob from 'src/services/hooks/cronJob'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

interface EditCronJobFormProps {
  name: string
  command: string
  pattern: SelectOption
  run_as_user: SelectOption
}

interface EditCronJobPageProps {
  projectId: string
  environmentId: string
  cronJobId: string
  navigate: NavigateFn
}

export default function EditCronJob({
  projectId,
  environmentId,
  cronJobId,
  navigate,
}: EditCronJobPageProps) {
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { notifySuccess } = useNotifications()
  const { data: openedProject } = useProject(int(projectId))
  const {
    data: cronJob,
    update: updateCronJob,
    isUpdating,
    mutate,
  } = useCronJob(int(cronJobId))

  const formMethods = useForm<EditCronJobFormProps>({
    mode: 'onBlur',
    defaultValues: cronJob
      ? {
          name: cronJob.name,
          command: cronJob.command,
          run_as_user: {
            label: cronJob.run_as_user,
            value: cronJob.run_as_user,
          },
          pattern: {
            label: cronJob.pattern_human_readable,
            value: cronJob.pattern,
          },
        }
      : undefined,
  })
  const cronJobDetailsPath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'cronjobs',
    cronJobId
  )

  const userOptions =
    openedProject?.os_users.map((projectUser: Record<string, any>) => ({
      label: projectUser.name,
      value: projectUser.name,
    })) ?? []

  const onSubmit: SubmitHandler<EditCronJobFormProps> = (cronJob) => {
    const id = int(cronJobId)

    if (!id) return

    const updateCronJobData = {
      id,
      name: cronJob.name,
      command: cronJob.command,
      pattern: cronJob.pattern.value,
      run_as_user: cronJob.run_as_user.value,
    }

    updateCronJob(
      updateCronJobData,
      () => {
        notifySuccess('Updated cronJob')
        mutate()
        navigate(cronJobDetailsPath)
      },
      (error) => {
        setErrorData(error)
      }
    )
  }

  const onCancel = () => {
    navigate(cronJobDetailsPath)
  }

  const steppers: StepperDataProps<EditCronJobFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep userOptions={userOptions} />,
      validateFields: [
        'name',
        'command',
        'pattern',
        'run_as_user',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...formMethods}>
        <Steppers<EditCronJobFormProps>
          useFormMethods={formMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isUpdating}
          error={errorData}
        />
      </FormProvider>
    </Container>
  )
}
