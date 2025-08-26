import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { EditStep } from './EditStep'
import type { EditStepFormData } from './EditStep'
import { Container, Steppers, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type FormData = EditStepFormData

type EditServerParams = Pick<RouteParams, 'environmentId' | 'serverId'>

function EditServer() {
  const { serverId } = useParams<EditServerParams>()
  const { navigate } = useLocation()
  const { triggerNotification } = useNotifications()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const basePath =
    location.pathname as '/projects/:projectId/environments/:environmentId/servers/:serverId/edit'
  const pathToRedirect = joinPaths([
    basePath,
    '../',
  ])

  const {
    data: serverData,
    isLoading: isLoadingServer,
    update,
    isSubmitting,
  } = useServer(int(serverId))

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  const isLoading = isLoadingServer || isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const serverEditPermission = 'server:update' as const satisfies Permission

  if (!isUserAllowedTo(serverEditPermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${serverEditPermission}"`,
          type: 'error',
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const onSubmit: SubmitHandler<FormData> = (formData) => {
    const resourceId = int(serverId)

    if (!isDefined(resourceId)) return
    if (formData.credential_id?.value === 'add-credential') return

    update(
      resourceId,
      {
        id: resourceId,
        credential_id: String(formData.credential_id?.value),
        ip_address: formData.ip_address,
        ssh_port: Number(formData.ssh_port),
        max_parallel_actions: Number(formData.max_parallel_actions),
      },
      () => {
        triggerNotification({
          resourceType: 'server',
          operation: 'edit',
        })
        navigate(pathToRedirect)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => navigate(pathToRedirect)

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: `Edit ${label.server}`,
      component: <EditStep server={serverData} />,
      validateFields: [
        'ip_address',
        'ssh_port',
        'max_parallel_actions',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export type { EditServerParams }
export { EditServer }
