import { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import { useDaemon } from 'src/services/hooks/daemons'
import { useProject } from 'src/services/hooks/project'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { ReviewStep } from './ReviewStep'
import type { WorkingDirectoryStepFormData } from './WorkingDirectoryStep'
import { WorkingDirectoryStep } from './WorkingDirectoryStep'

type DaemonFormData = DetailsStepFormData & WorkingDirectoryStepFormData

interface DaemonFormProps {
  projectId: number
  environmentId: number
  daemonId?: number
  mode: 'add' | 'edit'
}

function DaemonForm({
  projectId,
  environmentId,
  daemonId,
  mode,
}: DaemonFormProps) {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))
  const applicationId = int(urlSearchParams.get('application-id'))

  const navigate = useNavigate()
  const [errors, setErrors] = useState<
    SdkExceptions.ErrorResponseData | undefined
  >(undefined)
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<DaemonFormData>({
    mode: 'onBlur',
  })
  const { data: project, isLoading: isLoadingProject } = useProject(projectId)
  const {
    data: daemon,
    create,
    update,
    isMutating,
    isLoading: isLoadingDaemon,
  } = useDaemon(daemonId, {
    onSuccess: ({ data }) => {
      // Keep user input, instead of
      // overriding with daemon data
      if (useFormMethods.formState.isDirty) return

      useFormMethods.reset({
        ...data,
        application: isDefined(data.application)
          ? {
              label: data.application.name,
              value: data.application.id,
            }
          : undefined,
        run_as_user: {
          label: data.run_as_user,
          value: data.run_as_user,
        },
      })
    },
  })

  const isEditRoute = mode === 'edit'

  const handleCancel = () => {
    if (isEditRoute && isDefined(daemonId)) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/daemons/${daemonId}`,
      })
    } else if (isDefined(applicationId)) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`,
      })
    } else {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/daemons`,
      })
    }
  }

  const handleSubmit: SubmitHandler<DaemonFormData> = (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: daemonId,
        environmentId,
        name: data.name,
        command: data.command,
        working_directory: data.working_directory ?? '',
        process_count: data.process_count,
        run_as_user: data.run_as_user!.value,
        application_id:
          data.application?.value !== 'redirect'
            ? (data.application?.value ?? null)
            : undefined,
        linked_resources:
          isDefined(linkedResourceType) && isDefined(linkedResourceId)
            ? [
                {
                  resource_type: linkedResourceType,
                  resource_id: linkedResourceId,
                },
              ]
            : undefined,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'daemon',
          operation: isEditRoute ? 'edit' : 'add',
        })

        // Navigate back to linked resource if created from there
        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#daemons`,
          })
          return
        }

        // Navigate back to application if specified
        if (isDefined(applicationId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`,
          })
          return
        }

        // Always redirect to details page after add/edit
        const resourceId = data?.id ?? daemonId
        if (isDefined(resourceId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/daemons/${resourceId}`,
          })
          return
        }

        // Fallback: navigate to list (only if no resource ID available)
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/daemons`,
        })
      },
      (err) => setErrors(err)
    )
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          daemon={daemon}
          project={project}
        />
      ),
      validateFields: ['name', 'command', 'run_as_user', 'process_count'],
    },
    {
      label: 'Working Directory',
      component: (
        <WorkingDirectoryStep
          daemon={daemon}
          projectId={projectId}
          environmentId={environmentId}
        />
      ),
      validateFields: ['working_directory'],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  const isLoading = isEditRoute ? isLoadingDaemon : isLoadingProject

  if (isLoading)
    return (
      <Container>
        <FormLoading />
      </Container>
    )

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<DaemonFormData> {...useFormMethods}>
        <MultiStepForm<DaemonFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitting={isMutating}
          error={errors}
        />
      </FormProvider>
    </Container>
  )
}

export type { DaemonFormData }
export { DaemonForm }
