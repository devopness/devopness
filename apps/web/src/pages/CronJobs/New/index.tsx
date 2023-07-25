import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import BuildingStep from './BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useCronJob from 'src/services/hooks/cronJob'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

export interface SelectOption {
  label: string
  value: string
}

export interface CronJobsFormProps {
  name: string
  command: string
  pattern: SelectOption
  run_as_user: SelectOption
}

interface NewCronJobPageProps {
  projectId: string
  environmentId: string
  cronJobId: string
  navigate: NavigateFn
}

export default function NewCronJob({
  navigate,
  projectId,
  environmentId,
  cronJobId,
}: NewCronJobPageProps) {
  const { notifySuccess } = useNotifications()
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const [
    loadPageError,
    setLoadPageError,
  ] = useState<string | undefined>(undefined)

  const { data: openedProject } = useProject(int(projectId))
  const {
    create: createCronJob,
    isCreating,
    mutate,
  } = useCronJob(int(cronJobId))
  const cronJobsSummaryPath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'cronjobs'
  )

  const userOptions =
    openedProject?.os_users.map((projectUser: Record<string, any>) => ({
      label: projectUser.name,
      value: projectUser.name,
    })) ?? []

  const useFormMethods = useForm<CronJobsFormProps>({
    mode: 'onBlur',
    defaultValues: {
      run_as_user: userOptions.at(0),
    },
  })

  const onSubmit: SubmitHandler<CronJobsFormProps> = (cronjob) => {
    const cronJobCreateData = {
      name: cronjob.name,
      command: cronjob.command,
      pattern: cronjob.pattern.value,
      run_as_user: cronjob.run_as_user.value,
    }

    createCronJob(
      int(environmentId),
      cronJobCreateData,
      ({ data: cronJob }) => {
        notifySuccess('Cron Job created')
        mutate()
        navigate(path.join(cronJobsSummaryPath, String(cronJob.id)))
      },
      (error) => {
        setErrorData(error)
      }
    )
  }

  const onCancel = () => {
    navigate(cronJobsSummaryPath)
  }

  const steppers: StepperDataProps<CronJobsFormProps>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          userOptions={userOptions}
          setLoadPageError={setLoadPageError}
          loadPageError={loadPageError}
        />
      ),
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
      <FormProvider {...useFormMethods}>
        <Steppers<CronJobsFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isCreating}
          error={errorData}
        />
      </FormProvider>
    </Container>
  )
}
