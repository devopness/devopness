import React, { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { servers } from 'src/services/devopness'

import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'

import { getRandomCharacters } from 'src/helpers/random'
import { convertBytesToGB } from 'src/helpers/format'

import { Label, Input, Select } from 'src/components/Forms'
import SelectCustom, { OptionProps } from 'src/components/Forms/SelectCustom'

interface DigitalOceanFormProps {
  providerName: string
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

const ProviderForm = ({ providerName }: DigitalOceanFormProps) => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { fetchServerOptions, staticData } = useStaticData()

  const { formState, register, control, setValue, watch } = useFormContext()

  const watchCloudService = watch('cloud_service')
  const watchRegion = watch('region')

  const providerSettings = useMemo(() => {
    const { providers } = staticData.servers

    if (Array.isArray(providers)) {
      return providers.find((provider) => provider.value === providerName)
    }
  }, [staticData.servers.providers])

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

  const cloudServiceOptions = useMemo(() => {
    if (providerSettings) {
      return providerSettings.cloud_services.map((cloudService) => ({
        label: cloudService.name,
        value: cloudService.code,
      }))
    }
    return []
  }, [providerSettings])

  const regionOptions = useMemo(() => {
    setValue('region', '')

    if (watchCloudService?.value) {
      const cloudService = providerHandler.findCloudService(
        watchCloudService.value
      )

      if (cloudService) {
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
    if (providerSettings && providerSettings.cloud_services.length > 0) {
      const availableCloudService = providerSettings.cloud_services[0]
      setValue('cloud_service', {
        label: availableCloudService.name,
        value: availableCloudService.code,
      })
    }
  }, [providerSettings])

  useEffect(() => {
    fetchServerOptions()
  }, [])

  return (
    <>
      <Label value="Server name" />
      <Input
        type="text"
        name="servername"
        error={formState.errors?.servername}
        inputref={register({ required: true })}
      />

      <Label
        value="Hostname"
        help
        helpValue={`
          The hostname must not contain spaces, underscores, accented characters or uppercase letters.
        `}
      />
      <Input
        type="text"
        name="hostname"
        error={formState.errors?.hostname}
        inputref={register({ required: true })}
        readOnly
      />

      <Label
        value="Validate web access to server"
        help
        helpValue={`
          Publish a simple landing page in the root domain of your web server
          to access via IP server.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[
              { label: 'Yes', value: true },
              { label: 'No', value: false },
            ]}
            error={formState.errors?.validate_web_public_access}
            {...controllerProps}
          />
        )}
        key="validate_web_public_access"
        name="validate_web_public_access"
        rules={{ required: true }}
        defaultValue={{
          label: 'Yes',
          value: true,
        }}
      />

      <Label value="Cloud service" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={cloudServiceOptions}
            error={formState.errors?.cloud_service}
            {...controllerProps}
          />
        )}
        key="cloud_service"
        name="cloud_service"
        rules={{ required: true }}
        defaultValue={null}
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

      <Label value="OS" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }]}
            error={formState.errors?.os}
            isDisabled
            {...controllerProps}
          />
        )}
        key="os"
        name="os"
        rules={{ required: true }}
        defaultValue={{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }}
      />

      <Label value="Instance" />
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
    </>
  )
}

export default ProviderForm
