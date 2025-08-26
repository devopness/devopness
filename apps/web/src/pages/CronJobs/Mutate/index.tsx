import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import { BuildingStep } from './Steps/BuildingStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useCronJob from 'src/services/hooks/cronJob'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

interface SelectOption {
  label: string
  value: string
}

interface CronJobsFormProps {
  name: string
  command: string
  pattern: SelectOption
  run_as_user: SelectOption
}

interface MutateCronJobPageProps {
  projectId: string
  environmentId: string
  cronJobId?: string
  navigate: NavigateFn
}

function MutateCronJob({
  navigate,
  projectId,
  environmentId,
  cronJobId,
}: MutateCronJobPageProps) {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const id = int(cronJobId)
  const isEditing = !!id

  const { triggerNotification } = useNotifications()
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
    update: updateCronJob,
    isCreating,
    data: cronJob,
    mutate,
  } = useCronJob(id)
  const cronJobsSummaryPath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'cronjobs'
  )
  const cronJobDetailsPath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'cronjobs',
    String(cronJobId)
  )

  const userOptions =
    openedProject?.os_users.map((projectUser: Record<string, any>) => ({
      label: projectUser.name,
      value: projectUser.name,
    })) ?? []

  const useFormMethods = useForm<CronJobsFormProps>({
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
      : {
          run_as_user: userOptions.at(0),
        },
  })

  const onSubmit: SubmitHandler<CronJobsFormProps> = (cronjob) => {
    const cronJobCreateData = {
      name: cronjob.name,
      command: cronjob.command,
      pattern: cronjob.pattern.value,
      run_as_user: cronjob.run_as_user.value,
      linked_resources:
        isDefined(linkedResourceType) && isDefined(linkedResourceId)
          ? [
              {
                resource_type: linkedResourceType,
                resource_id: linkedResourceId,
              },
            ]
          : undefined,
    }

    if (isEditing)
      updateCronJob(
        {
          ...cronJobCreateData,
          id,
        },
        () => {
          triggerNotification({
            resourceType: 'cronjob',
            operation: 'edit',
          })
          mutate()
          navigate(cronJobDetailsPath)
        },
        (error) => {
          setErrorData(error)
        }
      )
    else
      createCronJob(
        int(environmentId),
        cronJobCreateData,
        ({ data: cronJob }) => {
          triggerNotification({
            resourceType: 'cronjob',
            operation: 'add',
          })
          mutate()

          if (isDefined(linkedResourceType) && isDefined(linkedResourceId)) {
            navigate(
              joinPaths([
                location.pathname as '/projects/:id/environments/:id/cronjobs/add',
                '../..',
                `${linkedResourceType}s` as ':resourceType',
                String(linkedResourceId) as ':resourceId',
                '#cronjobs',
              ])
            )
            return
          }

          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/cronjobs/add',
              '../',
              String(cronJob.id) as ':resourceId',
            ])
          )
        },
        (error) => {
          setErrorData(error)
        }
      )
  }

  const onCancel = () => {
    if (isEditing) navigate(cronJobDetailsPath)
    else navigate(cronJobsSummaryPath)
  }

  const steppers: StepperDataProps<CronJobsFormProps>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          isEditing={isEditing}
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

export type { SelectOption, CronJobsFormProps }
export { MutateCronJob }
