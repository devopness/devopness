import { useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Input, Label } from '@devopness/ui-react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Illustration, Select, Text } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { useCredentialSettings } from 'src/services/hooks/credentials'
import { useNetworks } from 'src/services/hooks/network/networkList'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import { addSubnetImage } from './index'
import { Img } from './styled'

type CredentialStepFormData = {
  network: NestedValue<OptionProps<SdkModels.NetworkRelation | 'add-network'>>
  region: NestedValue<OptionProps<string>>
}

type CredentialStepProps = {
  projectId: number
  environmentId: number
}

function CredentialStep({ projectId, environmentId }: CredentialStepProps) {
  const { control, formState, watch, setValue, register } =
    useFormContext<CredentialStepFormData>()

  const selectedNetwork = watch('network')

  const { data: networksData, isLoading: isLoadingNetworks } = useNetworks({
    environmentId: environmentId,
    includeDefaultNetwork: false,
  })

  // Get the provider from selected network to fetch region details
  const selectedNetworkProvider =
    selectedNetwork?.value &&
    typeof selectedNetwork.value === 'object' &&
    'provider_name' in selectedNetwork.value
      ? selectedNetwork.value.provider_name
      : undefined

  const { credentialCloudService } = useCredentialSettings({
    environmentId: environmentId,
    provider: selectedNetworkProvider,
    resourceType: 'network',
  })

  // Register region field so it's part of the form
  useEffect(() => {
    register('region')
  }, [
    register,
  ])

  const networkOptions = useMemo(() => {
    const ADD_NEW_NETWORK = buildAddNewResourceTypeOption({
      resourceType: 'network',
    })

    return [
      ...networksData.map((network) => ({
        value: network,
        label: network.name,
        icon: network.provider_name,
      })),
      ADD_NEW_NETWORK,
    ]
  }, [
    networksData,
  ])

  // Extract region code from selected network
  const networkRegionCode =
    selectedNetwork?.value &&
    typeof selectedNetwork.value === 'object' &&
    'provision_input' in selectedNetwork.value
      ? selectedNetwork.value.provision_input?.settings?.region
      : undefined

  // Get full region name from credential service
  const networkRegion = useMemo(() => {
    if (!networkRegionCode || !credentialCloudService?.regions) return undefined

    const matchingRegion = credentialCloudService.regions.find(
      (r) => r.code === networkRegionCode
    )

    return matchingRegion
      ? {
          label: matchingRegion.name,
          value: matchingRegion.code,
        }
      : {
          label: networkRegionCode,
          value: networkRegionCode,
        }
  }, [
    networkRegionCode,
    credentialCloudService,
  ])

  // Auto-set region when network is selected
  useEffect(() => {
    if (networkRegion) {
      setValue('region', networkRegion)
    }
  }, [
    networkRegion,
    setValue,
  ])

  if (watch('network')?.value === 'add-network') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/networks/add`}
      />
    )
  }

  return (
    <>
      <Text
        title={`Create a new ${label.subnet}`}
        subTitle="Choose a network to create the subnet in"
      />

      <Illustration>
        <Img src={addSubnetImage} />
      </Illustration>

      <Label value={label.network} />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select<UnpackNestedValue<CredentialStepFormData['network']>['value']>
            inputref={ref}
            options={networkOptions}
            error={formState.errors?.network}
            isLoading={isLoadingNetworks}
            isClearable
            {...controllerProps}
          />
        )}
        key="network"
        name="network"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />

      <Label
        value="Region"
        helpValue="The subnet will be created in the same region as the network"
      />
      <Input
        type="text"
        value={networkRegion?.label || ''}
        onChange={() => {}} // Empty handler to avoid React warning
        readOnly
        disabled={!isDefined(networkRegion)}
        placeholder={
          isDefined(networkRegion)
            ? undefined
            : 'Select a network to see its region'
        }
      />
    </>
  )
}

export { CredentialStep }
export type { CredentialStepFormData }
