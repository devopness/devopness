import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import {
  useStaticCloudProviderServices,
  useStaticCloudProviders,
} from '@hooks/static'
import type { RouteComponentProps } from '@reach/router'

import { CloudProviderStep } from './CloudProviderStep'
import { DetailsStep } from './DetailsStep'
import { RegionStep } from './RegionStep'
import { ReviewStep } from './ReviewStep'
import type { OptionProps } from 'src/components/Forms'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { getImageAssetURLFor } from 'src/helpers/assets'
import useLocation from 'src/hooks/useLocation'
import { useCloudProviders } from 'src/services/hooks/cloudProviders'
import { useNetworks } from 'src/services/hooks/network/networkList'
import int from 'src/utils/int'

interface NetworkForm {
  cloudProvider: OptionProps<SdkModels.CloudProviderOptionsRelation>
  credential: OptionProps<{ id: number }>
  region: OptionProps<string>
  name: string
  cidr_block: string
}

interface NetworkFormProps extends RouteComponentProps {
  environmentId: string
}

function NetworkAddForm({ environmentId }: NetworkFormProps) {
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const { navigate } = useLocation()

  const useFormMethods = useForm<NetworkForm>({
    defaultValues: {
      cloudProvider: undefined,
    },
    mode: 'all',
  })
  const cloudProviderSelected = useFormMethods.watch('cloudProvider')

  const { add, isSubmitting } = useNetworks({
    environmentId: int(environmentId),
  })
  const { cloudProvidersAsFormOptions, data: staticCloudProviders } =
    useStaticCloudProviders()
  const { data: credentialData } = useCloudProviders()

  const filteredCloudProvider = staticCloudProviders?.data.find(
    ({ code }) => code === cloudProviderSelected?.value.code
  )
  const { regionAsFormOptions, data: staticCloudProviderServices } =
    useStaticCloudProviderServices(
      filteredCloudProvider?.cloud_services[0]?.code
    )
  const filteredCredentials = credentialData
    .map((value) => ({
      value,
      label: value.name,
    }))
    .filter(
      (credential) =>
        (credential.value.cloud_provider_code as string) ===
        (cloudProviderSelected?.value.code as string)
    )
  const filteredCloudProviderServiceByResourceType =
    staticCloudProviderServices?.data?.resource_types?.find(
      ({ devopness_resource_type }) => devopness_resource_type === 'network'
    )
  const returnToNetworks = () => navigate('../')

  const onSubmit: SubmitHandler<NetworkForm> = ({
    cloudProvider,
    cidr_block,
    credential,
    name,
    region,
  }) => {
    const networkModelData: SdkModels.NetworkEnvironmentCreate = {
      name: name,
      provision_input: {
        cloud_service_code: cloudProvider?.value.cloud_services[0]
          .code as unknown as SdkModels.ServerCloudServiceCode,
        credential_id: credential?.value.id,
        settings: {
          cidr_block: cidr_block,
          region: region?.value,
        },
      },
    }

    add(Number(environmentId), networkModelData, undefined, (err) => {
      setFormError(err)
    })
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
            initialValue: { label: 'Global', value: 'global' },
            options: [],
          },
        ]
      case SdkModels.CloudProviderServiceResourceTypeScope.Region:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
            options: regionAsFormOptions,
          },
        ]
      case SdkModels.CloudProviderServiceResourceTypeScope.Zone:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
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

  const steppers: StepperDataProps<NetworkForm>[] = [
    {
      label: 'Cloud Provider',
      component: (
        <CloudProviderStep
          // TODO: dynamically decide which cloud providers should be listed to end
          // user based on the return of `GET /static/cloud-provider-options`,
          // instead of hardcoding a check for `selfHosted`, cause multiple
          // CSPs might not have support to a cloud resource, therefore
          // should not be listed in the web app. Example: subnet is not
          // supported on DigitalOcean.
          // See: https://devopness.atlassian.net/browse/DVN-11803
          cloudProvider={cloudProvidersAsFormOptions.filter(
            ({ value }) =>
              value.code !== SdkModels.StaticCloudProviderCode.SelfHosted
          )}
          credentials={filteredCredentials}
        />
      ),
      validateFields: [
        'cloudProvider',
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

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<NetworkForm>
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

const addNetworkImage = getImageAssetURLFor('add-network-image.svg')

// eslint-disable-next-line import/no-default-export -- required for React.lazy
export default NetworkAddForm
export { addNetworkImage }
export type { NetworkFormProps }
