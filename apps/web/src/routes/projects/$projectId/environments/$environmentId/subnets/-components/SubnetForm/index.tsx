import React, { useEffect, useState } from 'react'
import {
  Container,
  type OptionProps,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import type { Unwrap } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

import type { CidrBlockStepFormData } from './CidrBlockStep'
import { CidrBlockStep } from './CidrBlockStep'
import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import { DetailsStep } from './DetailsStep'
import { ReviewStep } from './ReviewStep'

const addSubnetImage = getImageAssetURLFor('add-network-image.svg')
const typeOptions: OptionProps[] = [
  {
    label: 'Public',
    value: 'public',
  },
  {
    label: 'Private',
    value: 'private',
  },
]

type FormData = Unwrap<
  CredentialStepFormData &
    CidrBlockStepFormData & {
      name: string
      type: OptionProps<SdkModels.SubnetType>
      zone: OptionProps<string | undefined>
    }
>

interface SubnetFormProps {
  projectId: number
  environmentId: number
}

function SubnetForm({ projectId, environmentId }: SubnetFormProps) {
  const { triggerNotification } = useNotifications()
  const navigate = useNavigate()
  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)
  const { create: add, isMutating: isSubmitting } = useSubnet(undefined)
  const useFormMethods = useForm<FormData>({
    mode: 'all',
  })
  const { setValue } = useFormMethods

  // Watch the selected network
  const selectedNetwork = useFormMethods.watch('network')

  // Region is automatically set in CredentialStep based on the selected network
  const returnToSubnets = () => {
    // Navigate to environment subnets list (first-class resource)
    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/subnets`,
    })
  }

  const onSubmit: SubmitHandler<FormData> = ({
    name,
    type,
    region,
    zone,
    cidr_block,
    network,
  }) => {
    if (!isDefined(network?.value) || typeof network.value === 'string') {
      setFormError({
        message: 'Please select a network',
      })
      return
    }

    const selectedNetworkData = network.value

    add(
      {
        networkId: selectedNetworkData.id,
        name: name,
        type: type?.value,
        credential_id: selectedNetworkData.credential?.id ?? 0,
        provision_input: {
          settings: {
            cidr_block,
            region: region?.value,
            zone: zone?.value,
          },
        },
      },
      ({ data: response, actionId }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: 'create',
          name: 'subnet',
          provider_name: selectedNetworkData.provider_name_human_readable,
          id: name,
        })

        triggerNotification({
          resourceType: 'subnet',
          operation: 'add',
        })

        if (isDefined(actionId)) {
          navigate({ to: `/actions/${actionId}` })
          return
        }

        // Navigate to the created subnet details (first-class route)
        if (isDefined(response?.id)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/subnets/${response.id}`,
          })
        } else {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/subnets`,
          })
        }
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => returnToSubnets()

  const buildSteps = () => {
    const steps: StepperDataProps[] = [
      {
        label: label.network,
        component: (
          <CredentialStep
            projectId={projectId}
            environmentId={environmentId}
          />
        ),
        validateFields: ['network'],
      },
      {
        label: 'Details',
        component: <DetailsStep typeOptions={typeOptions} />,
        validateFields: ['name', 'type'],
      },
      {
        label: 'CIDR Block',
        component: <CidrBlockStep />,
        validateFields: ['cidr_block'],
      },
      {
        label: 'Review',
        component: <ReviewStep />,
        validateFields: [],
      },
    ]

    return steps
  }

  const steppers: StepperDataProps[] = buildSteps()

  useEffect(() => {
    setValue(
      'type',
      typeOptions.find(({ value }) => value === 'public')
    )
  }, [setValue])

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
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
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { addSubnetImage, SubnetForm }
