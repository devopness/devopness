import React, { useEffect, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import { CidrBlockStep } from './CidrBlockStep'
import type { CredentialStepFormData } from './CredentialStep'
import { CredentialStep } from './CredentialStep'
import { DetailsStep } from './DetailsStep'
import { RegionStep } from './RegionStep'
import { ReviewStep } from './ReviewStep'
import type { OptionProps } from 'src/components/Forms'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import {
  useCredential,
  useCredentialSettings,
} from 'src/services/hooks/credentials'
import { useNetwork } from 'src/services/hooks/network/network'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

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

type FormData = CredentialStepFormData & {
  name: string
  type: OptionProps<SdkModels.SubnetType>
  region: OptionProps<string>
  zone: OptionProps<string | undefined>
  cidr_block: string
}

type MutateSubnetParams = Pick<RouteParams, 'environmentId' | 'networkId'>

function MutateSubnet() {
  const { triggerNotification } = useNotifications()
  const { environmentId, networkId } = useParams<MutateSubnetParams>()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const { navigate } = useLocation()
  const { data: network } = useNetwork(int(networkId))
  const { create: add, isMutating: isSubmitting } = useSubnet(undefined)
  const useFormMethods = useForm<FormData>({
    mode: 'all',
  })
  const { data: credential } = useCredential(network?.credential?.id)
  const { credentialCloudService } = useCredentialSettings({
    environmentId: int(environmentId),
    provider: network?.provider_name,
    resourceType: 'network',
  })

  const credentialOptions = [
    network?.credential,
  ]
    .filter(isDefined)
    .map((credential) => ({
      value: credential,
      label: credential.name,
    }))
  const regionAsFormOptions =
    credentialCloudService?.regions?.map(({ code, name }) => ({
      value: code,
      label: name,
    })) ?? []
  const subnetResourceType = credentialCloudService?.resource_types?.find(
    ({ devopness_resource_type }) => devopness_resource_type === 'subnet'
  )
  const chosenRegion = useFormMethods.watch('region')
  const filteredZoneOptions: OptionProps[] =
    credentialCloudService?.regions
      ?.find(({ code }) => chosenRegion?.value === code)
      ?.zones?.map((zone) => ({
        label: zone,
        value: zone,
      })) ?? []
  const defaultZone = filteredZoneOptions.find(
    ({ value }) => value === 'default'
  )

  const networkRegion = network?.provision_input?.settings?.region
  const returnToSubnets = () =>
    navigate(
      joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/networks/:networkId/subnets/add',
        '../../',
        '#subnets',
      ])
    )

  const onSubmit: SubmitHandler<FormData> = ({
    credential,
    name,
    type,
    region,
    zone,
    cidr_block,
  }) => {
    add(
      {
        networkId: int(networkId),
        name: name,
        type: type?.value,
        credential_id:
          credential?.value !== 'add-credential' ? credential.value : 0,
        provision_input: {
          settings: {
            cidr_block: cidr_block,
            region: region?.value,
            zone: zone?.value,
          },
        },
      },
      ({ data: response, actionId }) => {
        Analytics.trackActionEvent('Resource Operation', {
          operation: 'create',
          name: 'subnet',
          provider_name: network?.provider_name,
          id: name,
        })

        triggerNotification({
          resourceType: 'subnet',
          operation: 'add',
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

        navigate(
          joinPaths(
            isDefined(response?.id)
              ? [
                  location.pathname as '/projects/:id/environments/:id/networks/:id/subnets/add',
                  '../',
                  String(response.id) as ':subnetId',
                ]
              : [
                  location.pathname as '/projects/:id/environments/:id/networks/:id/subnets/add',
                  '../..',
                  '#subnets',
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

    const steps: StepperDataProps<FormData>[] = [
      {
        label: label.credential,
        component: (
          <CredentialStep
            provider={
              isDefined(network)
                ? {
                    label: network.provider_name_human_readable,
                    value: network.provider_name,
                    icon: network.provider_name,
                  }
                : undefined
            }
            credentialOptions={credentialOptions}
          />
        ),
        validateFields: [
          'credential_provider',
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

  const steppers: StepperDataProps<FormData>[] = buildSteps()

  useEffect(() => {
    useFormMethods.setValue('credential', {
      label: credential?.name,
      value: credential?.id,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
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
      <FormProvider<FormData> {...useFormMethods}>
        <Steppers<FormData>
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

export { addSubnetImage, MutateSubnet }
