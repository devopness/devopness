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
import { useNetworkRule } from 'src/services/hooks/networkRule'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/typeGuards'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'

type NetworkRuleFormData = DetailsStepFormData

interface NetworkRuleFormProps {
  projectId: number
  environmentId: number
  networkRuleId?: number
  mode: 'add' | 'edit'
}

function NetworkRuleForm({
  projectId,
  environmentId,
  networkRuleId,
  mode,
}: NetworkRuleFormProps) {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const {
    data: networkRule,
    update,
    add,
    isMutating,
    isLoading: isLoadingNetworkRule,
  } = useNetworkRule(networkRuleId)

  const useFormMethods = useForm<NetworkRuleFormData>({
    mode: 'onBlur',
  })

  const isEditRoute = mode === 'edit'
  const isLoading = isEditRoute && isLoadingNetworkRule

  const onSubmit: SubmitHandler<NetworkRuleFormData> = (formData) => {
    const handleMutate = isEditRoute ? update : add

    handleMutate(
      {
        ...formData,
        environmentId,
        id: networkRuleId,
        direction: formData?.direction?.value,
        protocol: formData.protocol.value.protocol,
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
      ({ data: response }) => {
        triggerNotification({
          resourceType: 'network-rule',
          operation: isEditRoute ? 'edit' : 'add',
        })

        // Navigate back to linked resource if created from there
        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/${linkedResourceType}s/${linkedResourceId}#network-rules`,
          })
          return
        }

        // Always redirect to details page after add/edit
        const resourceId = response?.id ?? networkRuleId
        if (isDefined(resourceId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/network-rules/${resourceId}`,
          })
          return
        }

        // Fallback: navigate to list (only if no resource ID available)
        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/network-rules`,
        })
      },
      (error) => setFormError(error)
    )
  }

  const onCancel = () => {
    if (isEditRoute && isDefined(networkRuleId)) {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/network-rules/${networkRuleId}`,
      })
    } else {
      navigate({
        to: `/projects/${projectId}/environments/${environmentId}/network-rules`,
      })
    }
  }

  const steppers: StepperDataProps[] = [
    {
      label: 'Details',
      component: <DetailsStep networkRule={networkRule} />,
      validateFields: ['name', 'direction', 'protocol', 'cidr_block', 'port'],
    },
  ]

  if (isLoading) {
    return (
      <Container shouldRemoveTopMargin>
        <FormLoading />
      </Container>
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<NetworkRuleFormData> {...useFormMethods}>
        <MultiStepForm<NetworkRuleFormData>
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
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { NetworkRuleForm }
export type { NetworkRuleFormData }
