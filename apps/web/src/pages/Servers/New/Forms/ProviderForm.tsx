import React, { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { servers } from 'src/services/devopness'

import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'

import { getRandomCharacters } from 'src/helpers/random'
import { convertBytesToGB } from 'src/helpers/format'

import { Text, Label, Select, Input } from 'src/components/Forms'
import SelectCustom, { OptionProps } from 'src/components/Forms/SelectCustom'

import { StepDetails } from '../New.types'
import { isNull } from 'lodash'

interface ProviderFormProps {
  providerName: string;
  showDiskSizeInput?: boolean | false;
}

export const digitalOceanStepDetails: StepDetails = {
  label: 'DigitalOcean',
  validateFields: ['region', 'instance'],
}

export const awsStepDetails: StepDetails = {
  label: 'Amazon Web Services',
  validateFields: ['region', 'instance', 'storage_size'],
}

export const gcpStepDetails: StepDetails = {
  label: 'Google Cloud Platform',
  validateFields: ['region', 'instance', 'storage_size'],
}

export const ProviderHandler = (provider?: SdkModels.Provider) => {
  const findCloudService = (cloudServiceCode: string) => {
    const cloudServices = provider?.cloud_services

    if (cloudServices) {
      return cloudServices.find(({ code }) => code === cloudServiceCode)
    }
  }

  const findRegionByCloudServiceCode = (
    cloudServiceCode: string,
    cloudServiceRegion: string
  ) => {
    const cloudService = findCloudService(cloudServiceCode)
    const cloudServiceRegions = cloudService?.regions

    if (cloudServiceRegions) {
      return cloudServiceRegions.find((region) => {
        return region.value === cloudServiceRegion
      })
    }
  }

  return { findCloudService, findRegionByCloudServiceCode }
}

const ProviderForm = ({ providerName, showDiskSizeInput }: ProviderFormProps) => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { fetchServerOptions, staticData } = useStaticData()

  const { formState, register, control, setValue, watch, errors } = useFormContext()

  const watchCloudService = watch('cloud_service')
  const watchRegion = watch('region')
  const watchInstance = watch('instance')

  const providerSettings = useMemo(() => {
    const { providers } = staticData.servers

    if (Array.isArray(providers)) {
      return providers.find((provider) => provider.value === providerName)
    }
  }, [staticData.servers.providers, providerName])

  const providerHandler = ProviderHandler(providerSettings)

  const handleSetValue = (fieldName: string, value: string | number) => {
    setValue(fieldName, value, { shouldValidate: true })
  }

  const handleServerNameGenerator = () => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      const randomCaracters = getRandomCharacters('charactersAndnumbers')
      const newServerName = `${openedProject.data.name} ${openedEnvironment.data.name} ${randomCaracters}`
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

    if (watchCloudService?.value) {
      const cloudService = providerHandler.findCloudService(
        watchCloudService.value
      )

      if (cloudService && cloudService.regions) {
        return cloudService.regions.map((region) => ({
          label: region.human_readable,
          value: region.value,
        }))
      }
    }
    return []
  }, [watchCloudService])

  const instanceOptions = useMemo(() => {
    setValue('instance', '')

    if (watchCloudService?.value && watchRegion?.value) {
      const region = providerHandler.findRegionByCloudServiceCode(
        watchCloudService.value,
        watchRegion.value
      )

      if (region) {
        return region.available_instances.map(
          (availableInstance: SdkModels.CloudInstance): OptionProps => {
            const {
              name,
              family,
              vcpus,
              memory,
              default_disk_size,
            } = availableInstance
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
    }
    return []
  }, [watchCloudService, watchRegion])

  const minStorageSize = useMemo<number>(() => {
    if (watchCloudService?.value && watchRegion?.value) {
      const region = providerHandler.findRegionByCloudServiceCode(
        watchCloudService.value,
        watchRegion.value
      )

      if (region && watchInstance?.value) {
        return region.available_instances.find(instance => instance.name === watchInstance.value)?.default_disk_size ?? 0
      }
    }

    return 0
  }, [watchCloudService, watchRegion, watchInstance])

  useEffect(() => {
    if (watchServername !== null) {
      handleChangeHostName(watchServername)
    }
  }, [watchServername])

  useEffect(() => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      handleServerNameGenerator()
    }
  }, [openedProject.data, openedEnvironment.data])

  useEffect(() => {
    if (providerSettings && providerSettings.cloud_services && providerSettings.cloud_services.length > 0) {
      const availableCloudService = providerSettings.cloud_services[0]
      setValue('cloud_service', {
        label: availableCloudService.name,
        value: availableCloudService.code,
      })
    }
  }, [providerSettings])

  useEffect(() => {
    register('cloud_service')

    fetchServerOptions()
  }, [])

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
      {(showDiskSizeInput && minStorageSize)
        ? (<>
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
            inputref={register({ required: true, min: { value: minStorageSize, message: `Volume size must be at least ${minStorageSize} GB` }, })}
          />
        </>) : <React.Fragment />
      }
    </>
  )
}

export default ProviderForm
