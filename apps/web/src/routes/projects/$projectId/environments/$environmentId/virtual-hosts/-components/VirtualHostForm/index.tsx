import React, { useState } from 'react'
import { Container } from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useStaticResource } from '@hooks/static'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import {
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNotifications } from 'src/hooks/notification'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useVirtualHost } from 'src/services/hooks/virtualHost'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { ConfigurationStepFormData } from './ConfigurationStep'
import { ConfigurationStep } from './ConfigurationStep'
import { DetailsStep } from './DetailsStep'
import type { DetailsStepFormData } from './DetailsStep'
import { ReviewStep } from './ReviewStep'

type VirtualHostFormProps = {
  projectId: number
  environmentId: number
  virtualHostId?: number
  mode: 'add' | 'edit'
}

type VirtualHostFormData = DetailsStepFormData & ConfigurationStepFormData

function VirtualHostForm({
  projectId,
  environmentId,
  virtualHostId,
  mode,
}: VirtualHostFormProps) {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const isEditRoute = mode === 'edit'

  const applicationId = int(
    new URL(location.href).searchParams.get('application-id')
  )
  const pathToRedirect = isDefined(applicationId)
    ? `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`
    : `/projects/${projectId}/environments/${environmentId}/virtual-hosts`

  const [formError, setFormError] = useState<
    SdkExceptions.ErrorResponseData | null | undefined
  >(null)
  const useFormMethods = useForm<VirtualHostFormData>({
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
  } = useVirtualHost(virtualHostId)

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({ environmentId })

  const isLoading =
    isLoadingUserPermissions ||
    isLoadingStaticData ||
    (isEditRoute && isLoadingVirtualHost)

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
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

  const submitForm: SubmitHandler<VirtualHostFormData> = async (formData) => {
    const handleMutate = isEditRoute ? update : create

    handleMutate(
      {
        environmentId,
        resourceId: virtualHostId,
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

        // Navigate back to linked resource if created from there
        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#virtual-hosts`,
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
        const resourceId = data?.id ?? virtualHostId
        if (isDefined(resourceId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${resourceId}`,
          })
          return
        }

        // Fallback: navigate to list (only if no resource ID available)
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts`,
        })
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => {
    if (isEditRoute && isDefined(virtualHostId)) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`,
      })
    } else if (isDefined(applicationId)) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}`,
      })
    } else {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts`,
      })
    }
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          virtualHost={virtualHost}
          virtualHostTypes={staticResource?.virtual_host_types}
        />
      ),
      validateFields: ['type', 'name'],
    },
    {
      label: 'Configuration',
      component: (
        <ConfigurationStep
          projectId={projectId}
          environmentId={environmentId}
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
    <Container shouldRemoveTopMargin>
      <FormProvider<VirtualHostFormData> {...useFormMethods}>
        <MultiStepForm<VirtualHostFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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

export type { VirtualHostFormData }
export { VirtualHostForm }
