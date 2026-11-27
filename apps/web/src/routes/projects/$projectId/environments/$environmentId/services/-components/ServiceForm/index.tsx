import { useState } from 'react'
import { Container, type OptionProps } from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { MultiStepForm, type StepperDataProps } from '@devopness/ui-react'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import { useService } from 'src/services/hooks/service'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

import BuildingStep from './BuildingStep'

interface FormData {
  type: SdkModels.StaticServiceType & {
    label: string
    icon: string
  }
  version: OptionProps<string>
}

interface ServiceFormProps {
  projectId: number
  environmentId: number
}

function ServiceForm({ projectId, environmentId }: ServiceFormProps) {
  const navigate = useNavigate()
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const { triggerNotification } = useNotifications()
  const { create, isMutating: isCreating } = useService()
  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const onSubmit: SubmitHandler<FormData> = (formData) => {
    create(
      {
        environmentId,
        type: formData.type.value,
        initial_state: SdkModels.ServiceInitialState.Started,
        version: formData.version.value,
        auto_start: true,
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
          resourceType: 'service',
          operation: 'add',
        })

        // If created with linked resource, navigate back to that resource
        if (isDefined(linkedResourceType) && isDefined(linkedResourceId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#services`,
          })
          return
        }

        // After create, navigate to service details
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/services/${data.id}`,
        })
      },
      (error) => {
        const parsedError = parseApiError(error)
        setFormError({
          message: parsedError.formError.apiMessage,
          errors: error.errors,
        })
        const [fieldName, fieldError] = parsedError.fieldError
        if (fieldName === 'type' || fieldName === 'version') {
          useFormMethods.setError(fieldName, fieldError)
        }
      }
    )
  }

  const onCancel = (): void => {
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/services`,
    })
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: ['type', 'version'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<FormData>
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
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { ServiceForm }
export type { FormData as ServiceFormData }
