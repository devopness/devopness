import { useCallback, useState } from 'react'
import {
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form-v7'
import { FormProvider, useForm, useWatch } from 'react-hook-form-v7'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironmentCredentialSettings } from 'src/services/hooks/credentials'
import { useNetwork } from 'src/services/hooks/network'
import { useProject } from 'src/services/hooks/project'
import int from 'src/utils/int'
import { isDefined, isValidAction } from 'src/utils/type-guards'

import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import type { RegionStepFormData } from './RegionStep'
import type { RegionStepInput } from './RegionStep'
import { RegionStep } from './RegionStep'
import { ReviewStep } from './ReviewStep'

const addNetworkImage = getImageAssetURLFor('add-network-image.svg')

type FormData = CredentialStepFormData &
  RegionStepFormData &
  DetailsStepFormData

interface NetworkFormProps {
  projectId: number
  environmentId: number
  networkId?: number
  mode: 'add' | 'edit'
}

function NetworkForm({
  projectId,
  environmentId,
  networkId,
  mode,
}: NetworkFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()

  const environmentIdInt = int(environmentId)
  const networkIdInt = networkId ? int(networkId) : undefined
  const isEditRoute = mode === 'edit'

  const {
    data: network,
    isLoading: isLoadingNetwork,
    create,
    update,
    isMutating,
  } = useNetwork(networkIdInt)
  const { data: project } = useProject(projectId)

  const isLoading = isEditRoute && isLoadingNetwork

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<FormData>({
    mode: 'all',
  })

  // 'useWatch' ensures the component re-renders immediately upon provider selection,
  // bypassing the 'onBlur' delay to trigger 'useCredentialSettings' without waiting
  // for field focus loss, which prevents the "missing inputs" issue in the next step.
  const { credential_provider: cloudProviderSelected } = useWatch<FormData>({
    control: useFormMethods.control,
  })

  const { credentialCloudService } = useEnvironmentCredentialSettings({
    environmentId: environmentIdInt,
    provider: cloudProviderSelected?.value,
    resourceType: 'network',
  })

  const cloudServiceCode =
    credentialCloudService?.code as `${NonNullable<typeof credentialCloudService>['code']}`

  const regionAsFormOptions =
    credentialCloudService?.regions?.map(
      ({ code, name }: SdkModels.CloudProviderServiceRegion) => ({
        value: code,
        label: name,
      })
    ) ?? []

  const filteredCloudProviderServiceByResourceType =
    credentialCloudService?.resource_types?.find(
      ({
        devopness_resource_type,
      }: SdkModels.CloudProviderServiceResourceType) =>
        devopness_resource_type === 'network'
    )

  const onSubmit: SubmitHandler<FormData> = useCallback(
    ({ cidr_block, credential, credential_provider, name, region }) => {
      const mutateHandler = isEditRoute ? update : create

      mutateHandler(
        {
          id: networkIdInt,
          environmentId: environmentIdInt,
          name,
          credential_id:
            typeof credential?.value === 'number' ? credential.value : 0,
          provision_input: {
            cloud_service_code:
              cloudServiceCode as SdkModels.ServerCloudServiceCode,
            settings: {
              cidr_block: cidr_block,
              region: region!.value,
            },
          },
        },
        ({ data: response, actionId }) => {
          Analytics.trackActionEvent('Resource Operation', {
            operation: isEditRoute ? 'update' : 'create',
            name: 'network',
            provider_name: credential_provider.value,
            id: name,
          })

          triggerNotification({
            resourceType: 'network',
            operation: isEditRoute ? 'edit' : 'add',
          })

          if (isValidAction(actionId)) {
            navigate({ to: `/actions/${String(actionId)}` as any })
            return
          }

          if (isEditRoute) {
            // ✅ Navigate to network details
            navigate({
              to: `/projects/${projectId}/environments/${environmentId}/networks/${networkId}`,
            })
            return
          }

          // ✅ Navigate to new network details or list
          if (isDefined(response?.id)) {
            navigate({
              to: `/projects/${projectId}/environments/${environmentId}/networks/${response.id}`,
            })
          } else {
            navigate({
              to: `/projects/${projectId}/environments/${environmentId}/networks`,
            })
          }
        },
        (error) => {
          setFormError(error)
        }
      )
    },
    [
      isEditRoute,
      update,
      create,
      networkIdInt,
      environmentIdInt,
      cloudServiceCode,
      triggerNotification,
      navigate,
      projectId,
      environmentId,
      networkId,
    ]
  )

  const onCancel = useCallback(() => {
    navigate({
      to:
        isEditRoute && isDefined(networkId)
          ? `/projects/${projectId}/environments/${environmentId}/networks/${networkId}`
          : `/projects/${projectId}/environments/${environmentId}/networks`,
    })
  }, [navigate, projectId, environmentId, networkId, isEditRoute])

  const getRegionStepInputs = (
    scope: SdkModels.CloudProviderServiceResourceTypeScope | undefined
  ): RegionStepInput[] => {
    switch (scope) {
      case SdkModels.CloudProviderServiceResourceTypeScope.Global:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
            initialValue: {
              label: 'Global',
              value: 'global',
            },
            options: [],
          },
        ]
      case SdkModels.CloudProviderServiceResourceTypeScope.Region:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
            initialValue: isDefined(network)
              ? {
                  label: network.provision_input.settings.region,
                  value: network.provision_input.settings.region,
                }
              : undefined,
            options: regionAsFormOptions,
          },
        ]
      case SdkModels.CloudProviderServiceResourceTypeScope.Zone:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
            initialValue: isDefined(network)
              ? {
                  label: network.provision_input.settings.region,
                  value: network.provision_input.settings.region,
                }
              : undefined,
            options: regionAsFormOptions,
          },
          {
            id: `scope_${scope}_input_zone`,
            label: 'Region',
            key: 'zone',
            options: [],
          },
        ]
      default:
        return []
    }
  }

  const steppers: StepperDataProps[] = [
    {
      label: label.credential,
      component: (
        <CredentialStep
          network={network}
          projectId={projectId}
          environmentId={environmentId}
          organizationSlug={project?.organization?.url_slug}
        />
      ),
      validateFields: ['credential_provider', 'credential'],
    },
    {
      label: 'Region',
      component: (
        <RegionStep
          inputs={getRegionStepInputs(
            filteredCloudProviderServiceByResourceType?.scope
          )}
        />
      ),
      validateFields: ['region', 'zone'],
    },
    {
      label: 'Details',
      component: (
        <DetailsStep
          network={network}
          inputSettings={
            filteredCloudProviderServiceByResourceType?.input_settings
          }
        />
      ),
      validateFields: ['name', 'cidr_block'],
    },
    {
      label: 'Review',
      component: <ReviewStep environmentId={environmentId} />,
      validateFields: [],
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
          submitting={isMutating}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { addNetworkImage, NetworkForm }
export type { FormData, NetworkFormProps }
