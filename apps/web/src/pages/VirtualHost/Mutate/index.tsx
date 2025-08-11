import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useStaticResource } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'

import type { ConfigurationStepFormData } from './ConfigurationStep'
import { ConfigurationStep } from './ConfigurationStep'
import { DetailsStep } from './DetailsStep'
import type { DetailsStepFormData } from './DetailsStep'
import { ReviewStep } from './ReviewStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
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
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const params = useParams<MutateVirtualHostParams>()
  const isEditRoute = isDefined(params.resourceId)

  const applicationId = int(
    new URL(location.href).searchParams.get('application-id')
  )
  const pathToRedirect = isDefined(applicationId)
    ? joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/add',
        '../..',
        'applications',
        String(applicationId) as ':resourceId',
      ])
    : joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/virtual-hosts/${':virtualHostId/edit' | 'add'}`,
        '../',
      ])
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)
  const useFormMethods = useForm<MutateVirtualHostFormData>({
    mode: 'onBlur',
  })
  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource('virtual-host')

  const {
    data: virtualHost,
    update,
    create,
    isSubmitting,
    isLoading: isLoadingVirtualHost,
  } = useVirtualHost(int(params.resourceId))

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  const isLoading =
    isLoadingUserPermissions ||
    isLoadingStaticData ||
    (isEditRoute && isLoadingVirtualHost)

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const mutatePermission: Permission = isEditRoute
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
    const handleMutate = isEditRoute ? update : create

    handleMutate(
      {
        environmentId: int(params.environmentId),
        resourceId: int(params.resourceId),
        application_id:
          formData.application?.value !== 'redirect'
            ? (formData.application?.value ?? null)
            : undefined,
        type: formData.type.value,
        name: formData.name,
        root_directory: formData.root_directory,
        application_listen_address: formData.application_listen_address,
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
          resourceType: 'virtual-host',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/virtual-hosts/add',
              '../..',
              `${linkedResourceType}s` as ':resourceType',
              String(linkedResourceId) as ':resourceId',
              '#virtual-hosts',
            ])
          )
          return
        }

        if (isDefined(applicationId)) {
          navigate(
            joinPaths(
              isEditRoute
                ? [
                    location.pathname as '/projects/:id/environments/:id/virtual-hosts/:id/edit',
                    '../../..',
                    'applications',
                    String(applicationId) as ':resourceId',
                  ]
                : [
                    location.pathname as '/projects/:id/environments/:id/virtual-hosts/add',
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
              location.pathname as '/projects/:id/environments/:id/virtual-hosts/add',
              '../',
              String(data.id) as ':resourceId',
            ])
          )
          return
        }

        navigate(
          joinPaths([
            location.pathname as `/projects/:id/environments/:id/virtual-hosts/${':id/edit' | 'add'}`,
            '../',
          ])
        )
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
      component: (
        <DetailsStep
          virtualHost={virtualHost}
          virtualHostTypes={staticResource?.virtual_host_types}
        />
      ),
      validateFields: [
        'type',
        'name',
      ],
    },
    {
      label: 'Configuration',
      component: (
        <ConfigurationStep
          environmentId={params.environmentId}
          virtualHost={virtualHost}
        />
      ),
      validateFields: [
        'application',
        'root_directory',
        'application_listen_address',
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
