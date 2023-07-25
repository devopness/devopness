import React, { useEffect, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'

import type { StepDetails } from '../New.types'
import { ProvidersAcronym } from '../New.types'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'
import { Input, Label, Text } from 'src/components/Forms'
import { getRandomCharacters } from 'src/helpers/random'
import { useEnvironments } from 'src/redux/environments'
import { servers } from 'src/services/devopness'

export const selfHostedStepDetails: StepDetails = {
  label: 'Custom',
  validateFields: [
    'ip_address',
    'ssh_port',
  ],
}

const SelfHostedForm = () => {
  const providerName = ProvidersAcronym.SELF_HOSTED
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { fetchCloudProviderService, staticData } = useStaticData()

  const { formState, register, setValue, watch } = useFormContext()

  const watchServername = watch('servername', '')
  const watchCloudService = watch('cloud_service')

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

  useEffect(() => {
    if (watchCloudService?.value) {
      fetchCloudProviderService(watchCloudService.value)
    }
  }, [
    watchCloudService,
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

  return (
    <>
      <Text
        title="Connect via IP Address"
        subTitle={`
          To connect a custom (existing) server to Devopness, provide IP and
          SSH Port for remote access to your server.
        `}
      />

      <Label value="Public IP Address" />
      <Input
        type="text"
        name="ip_address"
        error={formState.errors?.ip_address}
        inputref={register({ required: true })}
      />

      <Label
        value="SSH Port"
        help
        helpValue={`
          The network port used by the SSH service running on the server. Usually port 22.
        `}
      />
      <Input
        type="number"
        removeArrows
        name="ssh_port"
        defaultValue={22}
        error={formState.errors?.ssh_port}
        inputref={register({ required: true })}
      />
    </>
  )
}

export default SelfHostedForm
