import React, { useEffect, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { servers } from 'src/services/devopness'

import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'

import { getRandomCharacters } from 'src/helpers/random'

import { Text, Label, Input, Select } from 'src/components/Forms'

interface SelfHostedServerOSProps {
  providerName: string
}

const SelfHostedServerOS = ({ providerName }: SelfHostedServerOSProps) => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { fetchCloudProviders, staticData } = useStaticData()

  const { formState, register, control, setValue, watch } = useFormContext()

  const providerSettings = useMemo(() => {
    const { providers } = staticData.cloudProviders

    if (Array.isArray(providers)) {
      return providers.find((provider) => provider.code === providerName)
    }
  }, [staticData.cloudProviders.providers])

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

    fetchCloudProviders()
  }, [])

  return (
    <>
      <Text
        title="Ensure that you are using or creating a fresh server"
        subTitle={`
          Devopness does not install any services in the background and will
          only access your server when you request it.
        `}
      />
      <Label
        help
        helpValue="Make sure to select the correct OS that matches with the one on your server, this determines how our install script should behave."
        value="Supported OS"
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[{ label: 'Ubuntu 18.04', value: 'Ubuntu 18.04 LTS' }]}
            error={formState.errors?.os}
            readOnly
            {...controllerProps}
          />
        )}
        key="os"
        name="os"
        rules={{ required: true }}
        defaultValue={{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }}
      />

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
    </>
  )
}

export default SelfHostedServerOS
