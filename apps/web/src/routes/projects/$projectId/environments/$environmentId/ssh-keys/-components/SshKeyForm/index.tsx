import { useState } from 'react'
import { Container } from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { FormLoading } from '@devopness/ui-react'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { useNotifications } from 'src/hooks/notification'
import useSshKey from 'src/services/hooks/sshKey'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/typeGuards'

import type { BuildingStepFormData } from './BuildingStep'
import { BuildingStep } from './BuildingStep'

type SshKeyFormData = BuildingStepFormData

interface SshKeyFormProps {
  projectId: number
  environmentId: number
  sshKeyId?: number
  mode: 'add' | 'edit'
}

function SshKeyForm({
  projectId,
  environmentId,
  sshKeyId,
  mode,
}: SshKeyFormProps) {
  const navigate = useNavigate()

  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const isEditRoute = mode === 'edit'

  const [errors, setErrors] = useState<
    SdkExceptions.ErrorResponseData | undefined
  >(undefined)
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<SshKeyFormData>({
    mode: 'onBlur',
  })

  const {
    data: sshKey,
    create,
    update,
    isMutating,
    isLoading: isLoadingSshKey,
  } = useSshKey(isEditRoute ? sshKeyId : undefined, {
    onSuccess: ({ data }) => {
      // Keep user input, instead of
      // overriding with ssh key data
      if (useFormMethods.formState.isDirty) return

      useFormMethods.reset(data)
    },
  })

  const onSubmit: SubmitHandler<SshKeyFormData> = (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: sshKeyId,
        environmentId,
        ...data,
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
      ({ data: responseData }) => {
        triggerNotification({
          resourceType: 'ssh-key',
          operation: isEditRoute ? 'edit' : 'add',
        })

        // If created with linked resource, navigate back to that resource
        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#ssh-keys`,
          })
          return
        }

        // After create or edit, navigate to details page
        const resourceId = responseData?.id ?? sshKeyId
        if (isDefined(resourceId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/ssh-keys/${resourceId}`,
          })
          return
        }

        // Fallback: navigate to list (only if no resource ID available)
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/ssh-keys`,
        })
      },
      (err) => setErrors(err)
    )
  }

  const onCancel = () => {
    if (isEditRoute && isDefined(sshKeyId)) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/ssh-keys/${sshKeyId}`,
      })
    } else {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/ssh-keys`,
      })
    }
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Building',
      component: <BuildingStep sshKey={sshKey} />,
      validateFields: ['name', 'public_key'],
    },
  ]

  const isLoading = isEditRoute && isLoadingSshKey

  if (isLoading)
    return (
      <Container>
        <FormLoading />
      </Container>
    )

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<SshKeyFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isMutating}
          error={errors}
        />
      </FormProvider>
    </Container>
  )
}

export { SshKeyForm }
export type { SshKeyFormData }
