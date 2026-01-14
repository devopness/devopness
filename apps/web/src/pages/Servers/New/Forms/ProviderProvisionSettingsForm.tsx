import { useEffect, useMemo } from 'react'
import type { NestedValue, UnpackNestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import type { MultiValue } from 'react-select'

import type { SdkModels } from '@devopness/sdk-js'
import { Input } from '@devopness/ui-react'
import { useParams } from '@reach/router'

import type { OptionProps } from 'src/components/Forms'
import { Label, Select, Text } from 'src/components/Forms'
import type { OptionProps as OptionPropsSelectCustom } from 'src/components/Forms/SelectCustom'
import SelectCustom from 'src/components/Forms/SelectCustom'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { buildAddNewResourceTypeOption } from 'src/helpers/buildCreateNewResourceTypeOption'
import { convertMegabytesToGB } from 'src/helpers/format'
import { useFormValues } from 'src/hooks/useFormValues'
import type { FormData } from 'src/pages/Servers/New'
import { useCredentialSettings } from 'src/services/hooks/credentials'
import { useNetworks } from 'src/services/hooks/network/networkList'
import { useStaticCloudProviderServiceInstances } from 'src/services/hooks/static/cloudProviderServicesInstances'
import { useSubnets } from 'src/services/hooks/subnet/subnetList'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'
import { FieldWrapper, MultipleFieldWrapper } from '../styled'

type ProvisionSettingsStepFormData = {
  region: NestedValue<OptionProps<string>>
  network: NestedValue<
    OptionProps<SdkModels.NetworkRelation | (typeof ADD_NEW_NETWORK)['value']>
  >
  subnet: NestedValue<
    OptionProps<
      SdkModels.SubnetRelation | (typeof ADD_NEW_SUBNET)['value'] | null
    >
  >
  instance: OptionPropsSelectCustom
  storage_size: number
  cloud_service: NestedValue<OptionProps<`${SdkModels.ServerCloudServiceCode}`>>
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
  const { formState, register, control, setValue, errors, clearErrors } =
    useFormContext()

  const {
    credential_provider: credentialProvider,
    cloud_service: cloudService,
    region,
    instance,
    network,
    subnet,
  } = useFormValues<FormData>()
  const providerName = credentialProvider?.value
  const { environmentId } = useParams<Pick<RouteParams, 'environmentId'>>()

  const { credentialCloudService } = useCredentialSettings({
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
    (resourceType) =>
      resourceType.input_settings.some(
        (setting) => setting.name === 'storage_size'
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
      (rt) => rt.devopness_resource_type === 'network' && rt.scope === 'global'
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
    networkId:
      network?.value !== 'add-network' ? int(network?.value?.id) : undefined,
  })

  const regionOptions =
    credentialCloudService?.regions?.map(({ code, name }) => ({
      value: code,
      label: name,
    })) ?? []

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
            label: `${name} (${family})`,
            iconNameLabel: 'server',
            labelDescription: `${vcpus} vCPUs (${architecture}), ${memoryInGB} GB Memory`,
            iconNameLabelDescription: 'storage',
            value: name,
          } as const satisfies OptionPropsSelectCustom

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
          } as const satisfies OptionPropsSelectCustom
        }
      ) ?? [],
    [
      instances,
    ]
  )

  const minStorageSize = useMemo(() => {
    if (!instance?.value) return DEFAULT_MIN_STORAGE_SIZE

    return (
      instances?.find(({ name }) => name === instance.value)
        ?.default_disk_size ?? DEFAULT_MIN_STORAGE_SIZE
    )
  }, [
    instances,
    instance,
  ])

  useEffect(() => {
    register('cloud_service')
  }, [
    register,
  ])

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
  }, [
    credentialCloudService,
    cloudService?.value,
  ])

  if (network?.value === 'add-network') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:id/environments/:id/servers/add',
          '../..',
          'networks',
          'add',
        ])}
      />
    )
  }

  if (subnet?.value === 'add-subnet') {
    return (
      <Redirect
        to={joinPaths([
          location.pathname as '/projects/:id/environments/:id/servers/add',
          '../..',
          'networks',
          String(network?.value.id) as ':networkId',
          'subnets',
          'add',
        ])}
      />
    )
  }

  return (
    <>
      <Text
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
        render={({ ref, onChange, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={regionOptions}
            error={formState.errors?.region}
            onChange={(...props) => {
              setValue('network', undefined)
              clearErrors('network')

              setValue('subnet', undefined)
              clearErrors('subnet')

              onChange(...props)
            }}
            {...controllerProps}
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
            render={({ ref, ...controllerProps }) => (
              <Select<
                UnpackNestedValue<
                  ProvisionSettingsStepFormData['network']
                >['value']
              >
                inputref={ref}
                options={[
                  ...networkAsFormOptions,
                  ADD_NEW_NETWORK,
                ]}
                error={formState.errors?.network}
                isLoading={isLoadingNetwork}
                isDisabled={!isDefined(region?.value)}
                shouldAutoSelectSingleOption={!isLoadingNetwork}
                {...controllerProps}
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
            render={({ ref, ...controllerProps }) => (
              <Select<
                UnpackNestedValue<
                  ProvisionSettingsStepFormData['subnet']
                >['value']
              >
                inputref={ref}
                options={
                  isNetworkDefault
                    ? [
                        DEFAULT_SUBNET,
                      ]
                    : [
                        ...subnetOptionsAsFormOptions,
                        ADD_NEW_SUBNET,
                      ]
                }
                error={formState.errors?.subnet}
                isLoading={isLoadingSubnet}
                isDisabled={!isDefined(network?.value)}
                shouldAutoSelectSingleOption={!isLoadingSubnet}
                {...controllerProps}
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
        render={({ ref, onChange, ...controllerProps }) => (
          <SelectCustom
            inputref={ref}
            options={instanceOptions}
            isDisabled={!isDefined(region?.value)}
            error={formState.errors?.instance}
            onChange={async (
              e:
                | OptionPropsSelectCustom
                | MultiValue<OptionPropsSelectCustom>
                | null
            ) => {
              onChange(e)
              clearErrors('storage_size')
              if (!e) return
              let value: string | undefined
              if (Array.isArray(e)) {
                value = (e[0] as OptionPropsSelectCustom)?.value
              } else {
                value = (e as OptionPropsSelectCustom).value
              }
              if (!isDefined(value)) return
              const storageSize =
                instances?.find(({ name }) => name === value)
                  ?.default_disk_size ?? DEFAULT_MIN_STORAGE_SIZE
              setValue('storage_size', storageSize)
            }}
            {...controllerProps}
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
        name="storage_size"
        defaultValue={minStorageSize}
        // Using `readOnly`, instead of `disabled`, as disabled would prevent the value from being
        // added to the payload when a form is submitted.
        readOnly={!showDiskSizeInput || !minStorageSize}
        error={errors?.storage_size}
        ref={register({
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
