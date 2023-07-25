import React, { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { StepDetails } from '../New.types'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'
import { Input, Label, Select, Text } from 'src/components/Forms'
import type { OptionProps } from 'src/components/Forms/SelectCustom'
import SelectCustom from 'src/components/Forms/SelectCustom'
import { convertBytesToGB } from 'src/helpers/format'
import { getRandomCharacters } from 'src/helpers/random'
import { useEnvironments } from 'src/redux/environments'
import { servers } from 'src/services/devopness'

interface ProviderFormProps {
  providerName: string
  showDiskSizeInput?: boolean | false
}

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

const ProviderForm = ({
  providerName,
  showDiskSizeInput,
}: ProviderFormProps) => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const {
    fetchCloudProviderService,
    fetchCloudProviderServiceRegions,
    staticData,
  } = useStaticData()

  const { formState, register, control, setValue, watch, errors } =
    useFormContext()

  const watchCloudService = watch('cloud_service')
  const watchRegion = watch('region')
  const watchInstance = watch('instance')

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
        label: region.name,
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
        (availableInstance: SdkModels.CloudInstanceRelation): OptionProps => {
          const { name, family, vcpus, memory, default_disk_size } =
            availableInstance
          const vcpusStr = `vCPUs: ${vcpus}`
          const memoryFormated = `Memory: ${convertBytesToGB(memory)} GB`
          const defaultDiskSizeFormated = `Disk size: ${default_disk_size} GB`

          const option: OptionProps = {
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

  return (
    <>
      <Text
        title="Choose an instance type"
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

      <Label value="Instance type" />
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
      {showDiskSizeInput && minStorageSize ? (
        <>
          <Label
            value={`Disk size (GB)`}
            help
            helpValue={`Volume size must be at least ${minStorageSize} GB.`}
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
        </>
      ) : (
        <React.Fragment />
      )}
    </>
  )
}

export default ProviderForm
