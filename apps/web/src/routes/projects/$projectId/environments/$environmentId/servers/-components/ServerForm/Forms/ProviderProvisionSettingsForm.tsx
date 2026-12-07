import { useEffect, useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import {
  Input,
  Label,
  FormText,
  Select,
  type OptionProps,
} from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import { Controller, useFormContext } from 'react-hook-form-v7'
import type { MultiValue } from 'react-select'
import { FieldWrapper, MultipleFieldWrapper } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { convertMegabytesToGB } from 'src/helpers/format'
import { useFormValuesV7 } from 'src/hooks/useFormValuesV7'
import { useEnvironmentCredentialSettings } from 'src/services/hooks/credentials'
import { useNetworks } from 'src/services/hooks/network/networkList'
import { useStaticCloudProviderServiceInstances } from 'src/services/hooks/static/cloudProviderServicesInstances'
import { useSubnets } from 'src/services/hooks/subnet/subnetList'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { FormData } from '../index'

type ProvisionSettingsStepFormData = {
  region: OptionProps<string> | null
  network: OptionProps<
    SdkModels.NetworkRelation | (typeof ADD_NEW_NETWORK)['value']
  > | null
  subnet: OptionProps<
    SdkModels.SubnetRelation | (typeof ADD_NEW_SUBNET)['value'] | null
  > | null
  instance: OptionProps | null
  storage_size: number | null
  cloud_service: OptionProps<`${SdkModels.ServerCloudServiceCode}`> | null
}

const ADD_NEW_NETWORK = buildAddNewResourceTypeOption({
  resourceType: 'network',
})

const ADD_NEW_SUBNET = buildAddNewResourceTypeOption({
  resourceType: 'subnet',
})

const DEFAULT_SUBNET = {
  label: 'default',
  value: null,
} as const satisfies OptionProps

const DEFAULT_MIN_STORAGE_SIZE = 0

function ProviderProvisionSettingsForm() {
  const { formState, register, control, setValue, clearErrors } =
    useFormContext<FormData>()

  const {
    credential_provider: credentialProvider,
    cloud_service: cloudService,
    region,
    instance,
    network,
    subnet,
  } = useFormValuesV7<FormData>()
  const providerName = credentialProvider?.value
  const { projectId, environmentId } = useParams({ strict: false })

  const { credentialCloudService } = useEnvironmentCredentialSettings({
    environmentId: int(environmentId),
    provider: providerName,
    resourceType: 'server',
  })

  /**
   * The application needs to determine if the `storage_size` configuration
   * is supported for a given provider before enabling the user to change the Disk Size input.
   *
   * By performing this check, we ensure consistent
   * logic across the codebase and avoid duplicated or hardcoded validations.
   */
  const showDiskSizeInput = credentialCloudService?.resource_types?.some(
    (resourceType: SdkModels.CloudProviderServiceResourceType) =>
      resourceType.input_settings.some(
        (setting: SdkModels.CloudProviderInputSettings) =>
          setting.name === 'storage_size'
      )
  )

  /**
   * Determines whether the "network" resource type for the current cloud service
   * has a global scope or not.
   *
   * - Some providers (e.g., GCP) define networks as global resources (not tied to a region)
   * - Others (e.g., AWS, DigitalOcean) define networks as region-specific
   */
  const isProviderNetworkResourceGlobal =
    credentialCloudService?.resource_types?.some(
      (rt: SdkModels.CloudProviderServiceResourceType) =>
        rt.devopness_resource_type === 'network' && rt.scope === 'global'
    ) ?? false

  const isNetworkDefault =
    isDefined(network?.value) &&
    typeof network?.value === 'object' &&
    network?.value.id === 0

  const { data: networksData, isLoading: isLoadingNetwork } = useNetworks({
    environmentId: int(environmentId),
    includeDefaultNetwork: true,
    providerName,
    regionName: isProviderNetworkResourceGlobal ? 'global' : region?.value,
    fetchMode: 'provider-region',
  })
  const { data: instances } = useStaticCloudProviderServiceInstances({
    regionCode: region?.value ?? '',
    cloudProviderServiceCode: cloudService?.value ?? '',
  })
  const { data: subnetsData, isLoading: isLoadingSubnet } = useSubnets({
    environmentId: int(environmentId),
  })

  const regionOptions =
    credentialCloudService?.regions?.map(
      ({ code, name }: SdkModels.CloudProviderServiceRegion) => ({
        value: code,
        label: name,
      })
    ) ?? []

  const subnetOptionsAsFormOptions = subnetsData.map((subnet) => ({
    value: {
      ...subnet,
    },
    label: subnet.name,
  }))

  const networkAsFormOptions = networksData.map((network) => ({
    value: {
      ...network,
    },
    label: network.name,
  }))
  const defaultNetwork = networkAsFormOptions.find(
    ({ label }) => label === 'default'
  )

  const instanceOptions = useMemo(
    () =>
      instances?.map(
        ({
          architecture,
          family,
          memory,
          name,
          price_currency,
          price_hourly,
          price_monthly,
          vcpus,
        }) => {
          const memoryInGB = convertMegabytesToGB(memory)

          const formattedOption = {
            iconSize: 11,
            label: `${name} (${family})`,
            icon: 'server',
            labelDescription: `${vcpus} vCPUs (${architecture}), ${memoryInGB} GB Memory`,
            labelDescriptionIconName: 'storage',
            value: name,
          } as const satisfies OptionProps

          const priceHourlyFormatted =
            price_hourly > 0 ? `${price_currency} ${price_hourly}/hour` : ''

          const priceFormatted =
            priceHourlyFormatted && price_monthly > 0
              ? `${priceHourlyFormatted} (~${price_monthly}/month)`
              : priceHourlyFormatted

          if (!priceFormatted) {
            return formattedOption
          }
          return {
            ...formattedOption,
            labelDescription: `${formattedOption.labelDescription}, ${priceFormatted}`,
          } as const satisfies OptionProps
        }
      ) ?? [],
    [instances]
  )

  const minStorageSize = useMemo(() => {
    if (!instance?.value) return DEFAULT_MIN_STORAGE_SIZE

    return (
      instances?.find(({ name }) => name === instance.value)
        ?.default_disk_size ?? DEFAULT_MIN_STORAGE_SIZE
    )
  }, [instances, instance])

  useEffect(() => {
    register('cloud_service')
  }, [register])

  useEffect(() => {
    if (
      isDefined(credentialCloudService) &&
      credentialCloudService?.code !== cloudService?.value
    ) {
      setValue('cloud_service', {
        label: credentialCloudService.name,
        value: credentialCloudService.code,
      })
    }

    return () => {}
  }, [credentialCloudService, cloudService?.value])

  if (network?.value === 'add-network') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/networks/add`}
      />
    )
  }

  if (subnet?.value === 'add-subnet') {
    return (
      <Redirect
        to={`/projects/${projectId}/environments/${environmentId}/subnets/add?networkId=${network?.value.id}`}
      />
    )
  }

  return (
    <>
      <FormText
        title={`Region and machine configuration`}
        subTitle={`
          Choose the region and ${label.network} on which the ${label.server} will be provisioned,
          and set the hardware and storage specifications.
        `}
      />

      <Label
        value="Region"
        helpValue={`
          The region impacts performance in response time to user ${label.actions} and ${label.server} maintenance costs.
          Choose based on your priorities.
        `}
      />
      <Controller
        control={control}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => (
          <Select
            options={regionOptions}
            error={fieldState.error ?? formState.errors?.region}
            name={name}
            onBlur={onBlur}
            onChange={(...props) => {
              setValue('network', null)
              clearErrors('network')

              setValue('subnet', null)
              clearErrors('subnet')

              onChange(...props)
            }}
            value={value}
          />
        )}
        key="region"
        name="region"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />

      <MultipleFieldWrapper>
        <FieldWrapper size={40}>
          <Label
            value={label.network}
            helpValue={`${label.network} is a isolated infrastructure where you'll deploy and manage your cloud resources.`}
          />
          <Controller
            control={control}
            render={({ field, fieldState }) => (
              <Select<
                NonNullable<ProvisionSettingsStepFormData['network']>['value']
              >
                options={[...networkAsFormOptions, ADD_NEW_NETWORK]}
                error={fieldState.error ?? formState.errors?.network}
                isLoading={isLoadingNetwork}
                isDisabled={!isDefined(region?.value)}
                shouldAutoSelectSingleOption={!isLoadingNetwork}
                {...field}
              />
            )}
            key="network"
            name="network"
            rules={{
              required: true,
            }}
            defaultValue={!isLoadingNetwork ? defaultNetwork : null}
          />
        </FieldWrapper>

        <FieldWrapper size={50}>
          <Label
            value={label.subnet}
            helpValue={`${label.subnets} allows you to segment your ${label.network} into smaller parts. To configure your ${label.subnet}, first choose a ${label.network}.`}
          />
          <Controller
            control={control}
            render={({ field, fieldState }) => (
              <Select<
                NonNullable<ProvisionSettingsStepFormData['subnet']>['value']
              >
                options={
                  isNetworkDefault
                    ? [DEFAULT_SUBNET]
                    : [...subnetOptionsAsFormOptions, ADD_NEW_SUBNET]
                }
                error={fieldState.error ?? formState.errors?.subnet}
                isLoading={isLoadingSubnet}
                isDisabled={!isDefined(network?.value)}
                shouldAutoSelectSingleOption={!isLoadingSubnet}
                {...field}
              />
            )}
            key="subnet"
            name="subnet"
            rules={{
              required: true,
            }}
            defaultValue={!isLoadingSubnet ? DEFAULT_SUBNET : null}
          />
        </FieldWrapper>
      </MultipleFieldWrapper>

      <Label
        value="Instance type"
        helpValue={`
          Determines the CPU, memory and networking resources
          allocated to a ${label.server}. For details on costs and
          performance of each instance type, please refer to the
          cloud provider documentation.
        `}
      />
      <Controller
        control={control}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => (
          <Select
            options={instanceOptions}
            isDisabled={!isDefined(region?.value)}
            error={fieldState.error ?? formState.errors?.instance}
            name={name}
            onBlur={onBlur}
            onChange={async (
              e: OptionProps | MultiValue<OptionProps> | null
            ) => {
              onChange(e)
              clearErrors('storage_size')
              if (!e) return
              let value: string | undefined
              if (Array.isArray(e)) {
                value = e[0].value
              } else {
                value = (e as OptionProps).value as string
              }
              if (!isDefined(value)) return
              const storageSize =
                instances?.find(({ name }) => name === value)
                  ?.default_disk_size ?? DEFAULT_MIN_STORAGE_SIZE
              setValue('storage_size', storageSize)
            }}
            value={value}
          />
        )}
        key="instance"
        name="instance"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />

      <Label
        value={`Disk size (GB)`}
        helpValue={`
          Determines the storage capacity available to the ${label.server}'s operating
          system. The suggested ${minStorageSize} GB value is
          the minimum disk size required by the selected
          instance type. For details on storage costs, please
          refer to the cloud provider documentation.
        `}
      />
      <Input
        type="number"
        defaultValue={minStorageSize}
        // Using `readOnly`, instead of `disabled`, as disabled would prevent the value from being
        // added to the payload when a form is submitted.
        readOnly={!showDiskSizeInput || !minStorageSize}
        error={formState.errors?.storage_size}
        {...register('storage_size', {
          required: true,
          min: {
            value: minStorageSize,
            message: `Volume size must be at least ${minStorageSize} GB`,
          },
        })}
      />
    </>
  )
}

export { ProviderProvisionSettingsForm }
export type { ProvisionSettingsStepFormData }
