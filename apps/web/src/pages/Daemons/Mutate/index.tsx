import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { ReviewStep } from './ReviewStep'
import type { WorkingDirectoryStepFormData } from './WorkingDirectoryStep'
import { WorkingDirectoryStep } from './WorkingDirectoryStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useDaemon } from 'src/services/hooks/daemons'
import { useProject } from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutateDaemonFormData = DetailsStepFormData & WorkingDirectoryStepFormData
type MutateDaemonParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'daemonId'
>

function MutateDaemon() {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const params = useParams<MutateDaemonParams>()
  const daemonId = int(params.daemonId)
  const { navigate } = useLocation()
  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<MutateDaemonFormData>({
    mode: 'onBlur',
  })
  const { data: project, isLoading: isLoadingProject } = useProject(
    int(params.projectId)
  )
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

  const isEditRoute = isDefined(params.daemonId)
  const applicationId = int(
    new URL(location.href).searchParams.get('application-id')
  )

  const handleCancel = () =>
    navigate(
      joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/daemons/${'add' | ':daemonId/edit'}`,
        '../',
      ])
    )

  const handleSubmit: SubmitHandler<MutateDaemonFormData> = (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: daemonId,
        environmentId: int(params.environmentId),
        name: data.name,
        command: data.command,
        working_directory: data.working_directory ?? '',
        process_count: data.process_count,
        run_as_user: data.run_as_user.value,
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

        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/daemons/add',
              '../..',
              `${linkedResourceType}s` as ':resourceType',
              String(linkedResourceId) as ':resourceId',
              '#daemons',
            ])
          )
          return
        }

        if (isDefined(applicationId)) {
          navigate(
            joinPaths(
              isEditRoute
                ? [
                    location.pathname as '/projects/:id/environments/:id/daemons/:id/edit',
                    '../../..',
                    'applications',
                    String(applicationId) as ':resourceId',
                  ]
                : [
                    location.pathname as '/projects/:id/environments/:id/daemons/add',
                    '../..',
                    'applications',
                    String(applicationId) as ':resourceId',
                  ]
            )
          )
          return
        }

        if (isDefined(data?.id)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/daemons/add',
              '../',
              String(data.id) as ':resourceId',
            ])
          )
          return
        }

        navigate(
          joinPaths([
            location.pathname as `/projects/:id/environments/:id/daemons/${':id/edit' | 'add'}`,
            '../',
          ])
        )
      },
      (err) => setErrors(err)
    )
  }

  const steppers: StepperDataProps<MutateDaemonFormData>[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          daemon={daemon}
          project={project}
        />
      ),
      validateFields: [
        'name',
        'command',
        'run_as_user',
        'process_count',
      ],
    },
    {
      label: 'Working Directory',
      component: (
        <WorkingDirectoryStep
          daemon={daemon}
          environmentId={params.environmentId}
        />
      ),
      validateFields: [
        'working_directory',
      ],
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
        <Loading />
      </Container>
    )

  return (
    <Container noTopMargin>
      <FormProvider<MutateDaemonFormData> {...useFormMethods}>
        <Steppers<MutateDaemonFormData>
          useFormMethods={useFormMethods}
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

export type { MutateDaemonFormData }
export { MutateDaemon }
