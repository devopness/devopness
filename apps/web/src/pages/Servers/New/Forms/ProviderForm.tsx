import React, { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { servers } from 'src/services/devopness'

import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'

import { getRandomCharacters } from 'src/helpers/random'
import { convertBytesToGB } from 'src/helpers/format'

import { Label, Input, Select } from 'src/components/Forms'
import SelectCustom, { OptionProps } from 'src/components/Forms/SelectCustom'

interface DigitalOceanFormProps {
  providerSettings?: SdkModels.Provider
}

export const ProviderHandler = (provider?: SdkModels.Provider) => {
  const findCloudService = (code: string) => {
    return provider?.cloud_services.find(
      (cloudService) => cloudService.code === code
    )
  }

  const findRegionByCloudServiceCode = (
    cloudServiceCode: string,
    value: string
  ) => {
    const cloudService = findCloudService(cloudServiceCode)

    return cloudService?.regions.find((region) => region.value === value)
  }

  return { findCloudService, findRegionByCloudServiceCode }
}

const handleFormatInstanceOption = (
  availableInstance: SdkModels.CloudInstance
): OptionProps => {
  const { name, family, vcpus, memory, default_disk_size } = availableInstance
  const vcpusStr = `vCPUs: ${vcpus}`
  const memoryFormated = `Memory: ${convertBytesToGB(memory)} GB`
  const defaultDiskSizeFormated = `Disk size: ${default_disk_size} GB`

  return {
    value: name,
    option: `${name} (${family})`,
    optionDescription: `${vcpusStr}, ${memoryFormated}, ${defaultDiskSizeFormated}`,
    iconOption: 'server',
    iconOptionDescription: 'storage',
  }
}

const ProviderForm = ({ providerSettings }: DigitalOceanFormProps) => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()

  const { formState, register, control, setValue, watch } = useFormContext()

  const watchCloudService = watch('cloud_service')
  const watchRegion = watch('region')

  const providerHandler = ProviderHandler(providerSettings)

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

    if (watchCloudService && Object.keys(watchCloudService).includes('value')) {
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
        return region.available_instances.map(handleFormatInstanceOption)
      }
    }
    return []
  }, [watchCloudService, watchRegion])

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

  const handleChangeHostName = (serverName: string = '') => {
    const convertToHostname = servers.convertToHostname(serverName)
    handleSetValue('hostname', convertToHostname)
  }

  const watchServername = watch(['servername'])

  useEffect(() => {
    const serverName = watchServername.servername
    if (serverName !== null) {
      handleChangeHostName(serverName)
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
