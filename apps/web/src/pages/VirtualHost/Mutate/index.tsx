import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'

import type { ConfigurationStepFormData } from './ConfigurationStep'
import { ConfigurationStep } from './ConfigurationStep'
import { DetailsStep } from './DetailsStep'
import type { DetailsStepFormData } from './DetailsStep'
import { ReviewStep } from './ReviewStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useVirtualHost } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type MutateVirtualHostParams = Pick<RouteParams, 'environmentId' | 'resourceId'>
type MutateVirtualHostFormData = DetailsStepFormData & ConfigurationStepFormData

function MutateVirtualHostForm() {
  const navigate = useNavigate()
  const { notifySuccess } = useNotifications()
  const { resourceId, environmentId } = useParams<MutateVirtualHostParams>()

  const basePath =
    location.pathname as `/projects/:projectId/environments/:environmentId/virtual-hosts/${':virtualHostId/edit' | 'add'}`
  const pathToRedirect = joinPaths([
    basePath,
    '../',
  ])
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)
  const useFormMethods = useForm<MutateVirtualHostFormData>({
    mode: 'onBlur',
  })

  const {
    data: virtualHost,
    update,
    create,
    isSubmitting,
    isLoading: isLoadingVirtualHost,
  } = useVirtualHost(int(resourceId))

  const mutateSuccessMessage = isDefined(resourceId)
    ? `${virtualHost?.name ?? formatResourceTypePluralToHumanReadable('virtual-hosts')} updated`
    : `${formatResourceTypePluralToHumanReadable('virtual-hosts')} added`
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  const isLoading =
    isLoadingUserPermissions || (isDefined(resourceId) && isLoadingVirtualHost)

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const mutatePermission: Permission = isDefined(resourceId)
    ? 'virtual-host:update'
    : 'virtual-host:create'

  if (!isUserAllowedTo(mutatePermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${mutatePermission}"`,
          type: 'error',
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const submitForm: SubmitHandler<MutateVirtualHostFormData> = async (
    formData
  ) => {
    const handleMutate = isDefined(resourceId) ? update : create

    handleMutate(
      {
        environmentId: int(environmentId),
        resourceId: int(resourceId),
        application_id:
          formData.application?.value !== 'redirect'
            ? formData.application?.value ?? null
            : undefined,
        type: formData.type.value,
        name: formData.name,
        // TODO: remove expect error after API is updated to handle undefined root_directory
        // @ts-expect-error
        root_directory: formData.root_directory,
        forward_server_address: formData.forward_server_address,
      },
      () => {
        notifySuccess(mutateSuccessMessage)
        navigate(pathToRedirect)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => navigate(pathToRedirect)

  const steppers: StepperDataProps<MutateVirtualHostFormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep virtualHost={virtualHost} />,
      validateFields: [
        'type',
        'name',
      ],
    },
    {
      label: 'Configuration',
      component: (
        <ConfigurationStep
          environmentId={environmentId}
          virtualHost={virtualHost}
        />
      ),
      validateFields: [
        'application',
        'root_directory',
        'forward_server_address',
      ],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<MutateVirtualHostFormData> {...useFormMethods}>
        <Steppers<MutateVirtualHostFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          submitting={isSubmitting}
          onCancel={onCancel}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { MutateVirtualHostForm }
