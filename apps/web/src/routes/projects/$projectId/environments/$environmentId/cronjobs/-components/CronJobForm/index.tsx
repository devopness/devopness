import React, { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { Container } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import queryString from 'query-string'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { useNotifications } from 'src/hooks/notification'
import useCronJob from 'src/services/hooks/cronJob'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import { BuildingStep } from './Steps/BuildingStep'

interface SelectOption {
  label: string
  value: string
}

interface CronJobsFormProps {
  name: string
  command: string
  pattern: string
  run_as_user: SelectOption | null
}

interface CronJobFormProps {
  projectId: number
  environmentId: number
  cronJobId?: number
  mode: 'add' | 'edit'
}

function CronJobForm({
  projectId,
  environmentId,
  cronJobId,
  mode,
}: CronJobFormProps) {
  const navigate = useNavigate()
  const searchParams = queryString.parse(window.location.search)
  const linkedResourceType = searchParams['linked-resource-type'] as
    | string
    | undefined
  const linkedResourceId = int(searchParams['linked-resource-id'] as string)

  const isEditing = mode === 'edit'

  const { triggerNotification } = useNotifications()
  const [errorData, setErrorData] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const [loadPageError, setLoadPageError] = useState<string | undefined>(
    undefined
  )

  const { data: openedProject } = useProject(projectId)
  const {
    create: createCronJob,
    update: updateCronJob,
    isCreating,
    data: cronJob,
    mutate,
  } = useCronJob(cronJobId)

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
          pattern: cronJob.pattern,
        }
      : {
          run_as_user: userOptions.at(0) ?? null,
          pattern: '',
        },
  })

  const onSubmit: SubmitHandler<CronJobsFormProps> = (cronjob) => {
    const cronJobCreateData = {
      name: cronjob.name,
      command: cronjob.command,
      pattern: cronjob.pattern,
      run_as_user: cronjob.run_as_user!.value,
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
          id: cronJobId!,
        },
        () => {
          triggerNotification({
            resourceType: 'cronjob',
            operation: 'edit',
          })
          mutate()
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/cronjobs/${cronJobId}`,
          })
        },
        (error) => {
          setErrorData(error)
        }
      )
    else
      createCronJob(
        environmentId!,
        cronJobCreateData,
        ({ data: cronJob }) => {
          triggerNotification({
            resourceType: 'cronjob',
            operation: 'add',
          })
          mutate()

          if (isDefined(linkedResourceType) && isDefined(linkedResourceId)) {
            navigate({
              to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#cronjobs`,
            })
            return
          }

          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/cronjobs/${cronJob.id}`,
          })
        },
        (error) => {
          setErrorData(error)
        }
      )
  }

  const onCancel = () => {
    if (isEditing) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/cronjobs/${cronJobId}`,
      })
    } else {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/cronjobs`,
      })
    }
  }

  const steppers: StepperDataProps[] = [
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
      validateFields: ['name', 'command', 'pattern', 'run_as_user'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<CronJobsFormProps>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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
export { CronJobForm }
