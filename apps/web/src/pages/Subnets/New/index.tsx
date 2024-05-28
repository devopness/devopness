import React, { useEffect, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import type { RouteComponentProps } from '@reach/router'

import { CidrBlockStep } from './CidrBlockStep'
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
import useCredential from 'src/services/hooks/credential'
import { useNetwork } from 'src/services/hooks/network/network'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

interface SubnetNewForm {
  cloudProvider: OptionProps<SdkModels.CloudProviderOptionsRelation>
  credential: OptionProps<number>
  name: string
  type: OptionProps<SdkModels.SubnetType>
  region: OptionProps<string>
  zone: OptionProps<string | undefined>
  cidr_block: string
}

interface SubnetNewProps extends RouteComponentProps {
  environmentId: string
  networkId: string
}

function SubnetNew({ networkId }: SubnetNewProps) {
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { navigate } = useLocation()
  const { data: network } = useNetwork(int(networkId))
  const { add, isSubmitting } = useSubnet(undefined)
  const useFormMethods = useForm<SubnetNewForm>({
    defaultValues: {
      cloudProvider: undefined,
    },
    mode: 'all',
  })
  // empty 'onError' just for override default error handler
  const { credential, isError } = useCredential(
    network?.provision_input?.credential_id,
    { onError: () => {} }
  )

  // Here we try to save the user some clicks, and keep data consistency, by automatically
  // setting in the Subnet `ADD SERVER` form the same credential used to created the
  // Subnet's parent network.
  // However, as currently a credential belong to a single user, not shared between users
  // in the same team, project or environment, if the user trying to create a subnet is not
  // the same user who created the network, API will return 404 (correctly) when user B
  // tries to access credential of user A, so the `ADD SUBNET` flow would be interrupted
  // with no clear communication to the end user about what's going on in the web app.
  // To prevent this break in the user workflow, here we ignore the errors returned by
  // API and - in case the original network credential could not be retrieved - we
  // enable the input fields for the user to select a new credential. This is still not
  // great, as the user could pick up a credential for a different CSP account.
  // As now our ActionViewer displays errors returned by CSP backend, the
  // action step log should contain enough information for users to understand
  // that they chose an incompatible credential for subnet, as the network/VPC
  // will not be found on the CSP account, if that's not the same account.
  // This is far from ideal, and this flow will be completely re-designed once we
  // work on project: https://devopness.atlassian.net/browse/DVN-9971
  const { data: credentialData } = useCloudProviders({ shouldFetch: isError })
  const filteredCredentials = credentialData
    .map((value) => ({
      value,
      label: value.name,
    }))
    .filter(
      (credential) =>
        (credential.value.cloud_provider_code as string) ===
        (network?.provider_name as string)
    )

  const { data: cloudProviderServices, regionAsFormOptions } =
    useStaticCloudProviderServices(network?.provision_input?.cloud_service_code)

  const chosenRegion = useFormMethods.watch('region')
  const subnetResourceType = cloudProviderServices?.data?.resource_types?.find(
    ({ devopness_resource_type }) => devopness_resource_type === 'subnet'
  )
  const filteredZoneOptions: OptionProps[] =
    cloudProviderServices?.data?.regions
      ?.find(({ code }) => chosenRegion?.value === code)
      ?.zones?.map((zone) => ({
        label: zone,
        value: zone,
      })) ?? []
  const defaultZone = filteredZoneOptions.find(
    ({ value }) => value === 'default'
  )

  const networkRegion = network?.provision_input?.settings?.region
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
  const returnToSubnets = () =>
    navigate(
      joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/networks/:networkId/subnets/add',
        '../../',
        '#subnets',
      ])
    )

  const onSubmit: SubmitHandler<SubnetNewForm> = ({
    credential,
    name,
    type,
    region,
    zone,
    cidr_block,
  }) => {
    const subnetModelData: SdkModels.SubnetNetworkCreate = {
      name: name,
      type: type?.value,
      provision_input: {
        credential_id: credential?.value,
        settings: {
          cidr_block: cidr_block,
          region: region?.value,
          zone: zone?.value,
        },
      },
    }
    add(Number(networkId), subnetModelData, undefined, (error) =>
      setFormError(error)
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
            options: regionAsFormOptions,
          },
        ]
      case SdkModels.CloudProviderServiceResourceTypeScope.Region:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
            options: regionAsFormOptions,
            initialValue: regionAsFormOptions.find(
              ({ value }) => value === networkRegion
            ),
          },
        ]
      case SdkModels.CloudProviderServiceResourceTypeScope.Zone:
        return [
          {
            id: `scope_${scope}_input_region`,
            label: 'Region',
            key: 'region',
            options: regionAsFormOptions,
            initialValue: regionAsFormOptions.find(
              ({ value }) => value === networkRegion
            ),
          },
          {
            id: `scope_${scope}_input_zone`,
            label: 'Zone',
            key: 'zone',
            options: filteredZoneOptions,
          },
        ]
      default:
        return []
    }
  }

  const onCancel = () => returnToSubnets()

  const buildSteps = () => {
    const regionStepInputs = getRegionStepInputs(subnetResourceType?.scope)
    const hasRegionStep = regionStepInputs.length > 0

    const steps: StepperDataProps<SubnetNewForm>[] = [
      {
        label: 'Cloud Provider',
        component: (
          <CloudProviderStep
            credentialsOptions={
              filteredCredentials.length > 0 ? filteredCredentials : undefined
            }
          />
        ),
        validateFields: [
          'cloudProvider',
          'credential',
        ],
      },
      {
        label: 'Details',
        component: <DetailsStep typeOptions={typeOptions} />,
        validateFields: [
          'name',
          'type',
        ],
      },
      {
        label: 'CIDR Block',
        component: (
          <CidrBlockStep
            networkCidrBlock={
              network && 'cidr_block' in network.provision_input.settings
                ? (network.provision_input.settings.cidr_block as string)
                : undefined
            }
          />
        ),
        validateFields: [
          'cidr_block',
        ],
      },
      {
        label: 'Review',
        component: <ReviewStep />,
        validateFields: [],
      },
    ]

    if (hasRegionStep)
      steps.splice(2, 0, {
        label: 'Region',
        component: <RegionStep inputs={regionStepInputs} />,
        validateFields: [
          'region',
          'zone',
        ],
      })

    return steps
  }

  const steppers: StepperDataProps<SubnetNewForm>[] = buildSteps()

  useEffect(() => {
    useFormMethods.setValue('cloudProvider', {
      label: network?.provider_name_human_readable,
      value: network?.provider_name,
      icon: network?.provider_name,
    })
    useFormMethods.setValue('credential', {
      label: credential?.name,
      value: credential?.id,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    network,
    credential,
  ])

  useEffect(() => {
    useFormMethods.setValue(
      'type',
      typeOptions.find(({ value }) => value === 'public')
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    useFormMethods.setValue(
      'region',
      regionAsFormOptions.find(({ value }) => value === networkRegion)
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    subnetResourceType?.scope,
  ])

  useEffect(() => {
    useFormMethods.setValue('zone', defaultZone)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    defaultZone?.value,
  ])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<SubnetNewForm>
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

export { addNetworkImage, SubnetNew }
export type { SubnetNewProps as NetworkFormProps }
