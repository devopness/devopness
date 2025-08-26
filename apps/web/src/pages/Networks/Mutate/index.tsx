import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import type { RegionStepFormData } from './RegionStep'
import { RegionStep } from './RegionStep'
import { ReviewStep } from './ReviewStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useCredentialSettings } from 'src/services/hooks/credentials'
import { useNetwork } from 'src/services/hooks/network'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

const addNetworkImage = getImageAssetURLFor('add-network-image.svg')

type FormData = CredentialStepFormData &
  RegionStepFormData &
  DetailsStepFormData

type MutateNetworkParams = Pick<RouteParams, 'environmentId' | 'resourceId'>

function MutateNetwork() {
  const { triggerNotification } = useNotifications()
  const { environmentId, resourceId: networkId } =
    useParams<MutateNetworkParams>()
  const {
    data: network,
    isLoading: isLoadingCredential,
    create,
    update,
    isMutating,
  } = useNetwork(int(networkId))
  const isEditRoute = isDefined(networkId)
  const isLoading = isEditRoute && isLoadingCredential
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const { navigate } = useLocation()

  const useFormMethods = useForm<FormData>({
    mode: 'all',
  })
  const cloudProviderSelected = useFormMethods.watch('credential_provider') as
    | FormData['credential_provider']
    | undefined

  const { credentialCloudService } = useCredentialSettings({
    environmentId: int(environmentId),
    provider: cloudProviderSelected?.value,
    resourceType: 'network',
  })
  const cloudServiceCode =
    credentialCloudService?.code as `${NonNullable<typeof credentialCloudService>['code']}`
  const regionAsFormOptions =
    credentialCloudService?.regions?.map(({ code, name }) => ({
      value: code,
      label: name,
    })) ?? []
  const filteredCloudProviderServiceByResourceType =
    credentialCloudService?.resource_types?.find(
      ({ devopness_resource_type }) => devopness_resource_type === 'network'
    )

  const returnToNetworks = () => navigate('../')

  const onSubmit: SubmitHandler<FormData> = ({
    cidr_block,
    credential,
    credential_provider,
    name,
    region,
  }) => {
    const mutateHandler = isEditRoute ? update : create

    mutateHandler(
      {
        id: int(networkId),
        environmentId: int(environmentId),
        name,
        credential_id:
          typeof credential?.value === 'number' ? credential.value : 0,
        provision_input: {
          cloud_service_code:
            cloudServiceCode as SdkModels.ServerCloudServiceCode,
          settings: {
            cidr_block: cidr_block,
            region: region?.value,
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

        if (isDefined(actionId)) {
          navigate(
            joinPaths([
              '/',
              'actions',
              String(actionId) as ':actionId',
            ])
          )
          return
        }

        if (isEditRoute) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/networks/:networkId/edit',
              '../',
            ])
          )
          return
        }

        navigate(
          joinPaths(
            isDefined(response?.id)
              ? [
                  location.pathname as '/projects/:id/environments/:id/networks/add',
                  '../',
                  String(response.id) as ':networkId',
                ]
              : [
                  location.pathname as '/projects/:id/environments/:id/networks/add',
                  '../',
                ]
          )
        )
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const getRegionStepInputs = (
    scope: SdkModels.CloudProviderServiceResourceTypeScope | undefined
  ) => {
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

  const onCancel = () => returnToNetworks()

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: label.credential,
      component: <CredentialStep network={network} />,
      validateFields: [
        'credential_provider',
        'credential',
      ],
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
      validateFields: [
        'region',
        'zone',
      ],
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
      validateFields: [
        'name',
        'cidr_block',
      ],
    },
    {
      label: 'Review',
      component: <ReviewStep />,
      validateFields: [],
    },
  ]

  if (isLoading) {
    return (
      <Container noTopMargin>
        <Loading />
      </Container>
    )
  }

  return (
    <Container noTopMargin>
      <FormProvider<FormData> {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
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

export type { MutateNetworkParams, FormData }
export { addNetworkImage, MutateNetwork }
