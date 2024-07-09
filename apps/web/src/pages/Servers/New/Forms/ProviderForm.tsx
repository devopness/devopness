import React, { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import type { StepDetails } from '../New.types'
import { FieldWrapper, MultipleFieldWrapper } from '../styled'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'
import { Input, Label, Select, Text } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms'
import type { OptionProps as OptionPropsSelectCustom } from 'src/components/Forms/SelectCustom'
import SelectCustom from 'src/components/Forms/SelectCustom'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { convertBytesToGB } from 'src/helpers/format'
import { getRandomCharacters } from 'src/helpers/random'
import { useEnvironments } from 'src/redux/environments'
import { servers } from 'src/services/devopness'
import { useNetworks } from 'src/services/hooks/network/networkList'
import { useSubnets } from 'src/services/hooks/subnet/subnetList'
import int from 'src/utils/int'

interface ProviderFormProps {
  providerName: string
  showDiskSizeInput?: boolean | false
}

const addNetwork: OptionProps = {
  icon: 'network',
  label: 'Add network',
  value: 'add-network',
  iconSize: 14,
  isCreateLink: true,
} as const

const addSubnet: OptionProps = {
  icon: 'subnet',
  label: 'Add subnet',
  value: 'add-subnet',
  iconSize: 14,
  isCreateLink: true,
} as const

export const digitalOceanStepDetails: StepDetails = {
  label: 'DigitalOcean',
  validateFields: [
    'region',
    'instance',
  ],
}

export const awsStepDetails: StepDetails = {
  label: 'Amazon Web Services',
  validateFields: [
    'region',
    'instance',
    'storage_size',
  ],
}

export const gcpStepDetails: StepDetails = {
  label: 'Google Cloud Platform',
  validateFields: [
    'region',
    'instance',
    'storage_size',
  ],
}

function ProviderForm({ providerName, showDiskSizeInput }: ProviderFormProps) {
  const { formState, register, control, setValue, watch, errors } =
    useFormContext()

  const watchCloudService = watch('cloud_service')
  const watchRegion = watch('region')
  const watchInstance = watch('instance')
  const watchNetwork = watch('network')
  const watchSubnet = watch('subnet')

  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const isGCP = providerName === 'gcp'

  const { data: networksData, isLoading: isLoadingNetwork } = useNetworks({
    environmentId: int(openedEnvironment?.data?.id),
    includeDefaultNetwork: true,
    providerName,
    regionName: isGCP ? 'global' : watchRegion?.value,
    fetchMode: 'provider-region',
  })
  const {
    fetchCloudProviderService,
    fetchCloudProviderServiceRegions,
    staticData,
  } = useStaticData()
  const { data: subnetsData, isLoading: isLoadingSubnet } = useSubnets({
    networkId: int(watchNetwork?.value?.id),
  })
  const subnetOptionsAsFormOptions = subnetsData.map((subnet) => ({
    value: { ...subnet },
    label: subnet.name,
  }))

  const networkAsFormOptions = networksData.map((network) => ({
    value: { ...network },
    label: network.name,
  }))
  const defaultNetwork = networkAsFormOptions.find(
    ({ label }) => label === 'default'
  )
  const defaultSubnet: OptionProps = {
    label: 'default',
    value: null,
  }
  const subnetInputAsReadOnly =
    !formState?.dirtyFields?.network ||
    !Boolean(watchNetwork?.value) ||
    watchNetwork?.label === 'default'

  const providerSettings = useMemo(() => {
    const { providers } = staticData.cloudProviders

    if (Array.isArray(providers)) {
      return providers.find((provider) => provider.code === providerName)
    }
  }, [
    staticData.cloudProviders.providers,
    providerName,
  ])

  const handleSetValue = (fieldName: string, value: string | number) => {
    setValue(fieldName, value, { shouldValidate: true })
  }

  const handleServerNameGenerator = () => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      const randomCharacters = getRandomCharacters('charactersAndNumbers')
      const newServerName = `${openedProject.data.name} ${openedEnvironment.data.name} ${randomCharacters}`
      handleSetValue('servername', newServerName)
    }
  }

  const handleChangeHostName = (serverName: string) => {
    const convertToHostname = servers.convertToHostname(serverName)
    handleSetValue('hostname', convertToHostname)
  }

  const watchServername = watch('servername', '')

  const regionOptions = useMemo(() => {
    setValue('region', '')

    const { service } = staticData.cloudProviders

    if (service && service.regions) {
      return service.regions.map((region) => ({
        label: `${region.name} ${region.code}`,
        value: region.code,
      }))
    }

    return []
  }, [
    staticData.cloudProviders.service,
  ])

  const instanceOptions = useMemo(() => {
    setValue('instance', '')

    const { regions } = staticData.cloudProviders

    if (regions) {
      return regions.map(
        (
          availableInstance: SdkModels.CloudInstanceRelation
        ): OptionPropsSelectCustom => {
          const { name, family, vcpus, memory, default_disk_size } =
            availableInstance
          const vcpusStr = `vCPUs: ${vcpus}`
          const memoryFormated = `Memory: ${convertBytesToGB(memory)} GB`
          const defaultDiskSizeFormated = `Minimum disk size: ${default_disk_size} GB`

          const option: OptionPropsSelectCustom = {
            label: `${name} (${family})`,
            iconNameLabel: 'server',
            labelDescription: `${vcpusStr}, ${memoryFormated}, ${defaultDiskSizeFormated}`,
            iconNameLabelDescription: 'storage',
            value: name,
          }

          return option
        }
      )
    }
    return []
  }, [
    staticData.cloudProviders.regions,
    watchRegion,
  ])

  const minStorageSize = useMemo<number>(() => {
    const { regions } = staticData.cloudProviders

    if (regions && watchInstance?.value) {
      const region = regions.find(
        (region) => region.name === watchInstance.value
      )

      if (region) {
        return region.default_disk_size
      }
    }

    return 0
  }, [
    watchCloudService,
    watchRegion,
    watchInstance,
  ])

  useEffect(() => {
    if (watchServername !== null) {
      handleChangeHostName(watchServername)
    }
  }, [
    watchServername,
  ])

  useEffect(() => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      handleServerNameGenerator()
    }
  }, [
    openedProject.data,
    openedEnvironment.data,
  ])

  useEffect(() => {
    if (
      providerSettings &&
      providerSettings.cloud_services &&
      providerSettings.cloud_services.length > 0
    ) {
      const availableCloudService = providerSettings.cloud_services[0]
      setValue('cloud_service', {
        label: availableCloudService.name,
        value: availableCloudService.code,
      })
    }
  }, [
    providerSettings,
  ])

  useEffect(() => {
    register('cloud_service')
  }, [])

  useEffect(() => {
    if (watchCloudService?.value) {
      fetchCloudProviderService(watchCloudService.value)
    }
  }, [
    watchCloudService,
  ])

  useEffect(() => {
    if (watchCloudService?.value && watchRegion?.value) {
      fetchCloudProviderServiceRegions(
        watchCloudService.value,
        watchRegion.value
      )
    }
  }, [
    watchRegion,
  ])

  useEffect(() => {
    const network = watchNetwork?.value
    const subnet = watchSubnet?.value

    if (network === 'add-network') {
      navigate(
        `/projects/${openedProject?.data?.id}/environments/${openedEnvironment?.data?.id}/networks/add`
      )
    }

    if (subnet === 'add-subnet') {
      navigate(
        `/projects/${openedProject?.data?.id}/environments/${openedEnvironment?.data?.id}/networks/${network.id}/subnets/add`
      )
    }
  }, [
    openedEnvironment?.data,
    openedProject?.data,
    watchNetwork,
    watchSubnet,
  ])

  useEffect(() => {
    if (!isLoadingNetwork) setValue('network', defaultNetwork)
    if (!isLoadingSubnet) setValue('subnet', defaultSubnet)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchRegion,
    watchCloudService,
    isLoadingNetwork,
  ])

  useEffect(() => {
    if (subnetInputAsReadOnly) setValue('subnet', defaultSubnet)
    else setValue('subnet', null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchNetwork,
  ])

  return (
    <>
      <Text
        title="Network and resource configuration"
        subTitle={`
          We suggest choosing servers closer to who will access your data, to
          reduce the response time between click and the action to be performed
          for your users.
        `}
      />

      <Label value="Region" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={regionOptions}
            error={formState.errors?.region}
            {...controllerProps}
          />
        )}
        key="region"
        name="region"
        rules={{ required: true }}
        defaultValue={null}
      />

      <ConditionalComponent condition={Boolean(watchRegion?.value)}>
        <MultipleFieldWrapper>
          <FieldWrapper size={40}>
            <Label
              value="Network"
              helpValue="Network is a isolated infrastructure where you'll deploy and manage your cloud resources."
              help
            />
            <Controller
              control={control}
              render={({ ref, ...controllerProps }) => (
                <Select
                  inputref={ref}
                  options={
                    isLoadingNetwork
                      ? []
                      : [
                          ...networkAsFormOptions,
                          addNetwork,
                        ]
                  }
                  error={formState.errors?.network}
                  isLoading={isLoadingNetwork}
                  {...controllerProps}
                />
              )}
              key="network"
              name="network"
              rules={{ required: true }}
            />
          </FieldWrapper>

          <FieldWrapper size={50}>
            <Label
              value="Subnet"
              helpValue="Subnets allows you to segment your network into smaller parts. To configure your subnet, first choose a Network."
              help
            />
            <Controller
              control={control}
              render={({ ref, ...controllerProps }) => (
                <Select
                  inputref={ref}
                  options={
                    isLoadingSubnet
                      ? []
                      : [
                          ...subnetOptionsAsFormOptions,
                          addSubnet,
                        ]
                  }
                  error={formState.errors?.subnet}
                  readOnly={subnetInputAsReadOnly}
                  isLoading={isLoadingSubnet}
                  {...controllerProps}
                />
              )}
              key="subnet"
              name="subnet"
              rules={{ required: !subnetInputAsReadOnly }}
            />
          </FieldWrapper>
        </MultipleFieldWrapper>

        <Label
          value="Instance type"
          helpValue={`
            Determines the CPU, memory and networking resources
            allocated to a server. For details on costs and
            performance of each instance type, please refer to the
            cloud provider documentation.
          `}
        />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <SelectCustom
              inputref={ref}
              options={instanceOptions}
              error={formState.errors?.instance}
              {...controllerProps}
            />
          )}
          key="instance"
          name="instance"
          rules={{ required: true }}
          defaultValue={null}
        />
      </ConditionalComponent>

      <ConditionalComponent
        condition={Boolean(showDiskSizeInput) && Boolean(minStorageSize)}
      >
        <Label
          value={`Disk size (GB)`}
          helpValue={`
            Determines the storage capacity available to the server's operating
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
          error={errors?.storage_size}
          inputref={register({
            required: true,
            min: {
              value: minStorageSize,
              message: `Volume size must be at least ${minStorageSize} GB`,
            },
          })}
        />
      </ConditionalComponent>
    </>
  )
}

export default ProviderForm
