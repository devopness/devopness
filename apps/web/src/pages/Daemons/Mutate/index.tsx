import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { ConfigurationStepFormData } from './ConfigurationStep'
import { ConfigurationStep } from './ConfigurationStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useDaemon } from 'src/services/hooks/daemon/daemon'
import { useProject } from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutateDaemonFormData = ConfigurationStepFormData
type MutateDaemonParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'daemonId'
>

function MutateDaemon() {
  const params = useParams<MutateDaemonParams>()
  const daemonId = int(params.daemonId)
  const { navigate } = useLocation()
  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const { notifySuccess } = useNotifications()
  const useFormMethods = useForm<MutateDaemonFormData>({ mode: 'onBlur' })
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
        run_as_user: {
          label: data.run_as_user,
          value: data.run_as_user,
        },
      })
    },
  })

  const returnToDaemon = () =>
    navigate(
      joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/daemons/${'add' | ':daemonId/edit'}`,
        '../',
      ])
    )

  const handleCancel = () => returnToDaemon()

  const isEditRoute = isDefined(params.daemonId)

  const handleSubmit: SubmitHandler<MutateDaemonFormData> = (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: daemonId,
        environmentId: int(params.environmentId),
        name: data.name,
        command: data.command,
        working_directory: data.working_directory,
        process_count: data.process_count,
        run_as_user: data.run_as_user.value,
      },
      () => {
        notifySuccess(`${data.name} ${isEditRoute ? 'edited' : 'created'}`)
        returnToDaemon()
      },
      (err) => setErrors(err)
    )
  }

  const steppers: StepperDataProps<MutateDaemonFormData>[] = [
    {
      label: 'Configuration',
      component: (
        <ConfigurationStep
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

export { MutateDaemon }
