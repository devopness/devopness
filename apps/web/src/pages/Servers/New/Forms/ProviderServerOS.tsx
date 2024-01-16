import React, { useEffect, useMemo } from 'react'
import type { Validate } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'

import { FieldWrapper, MultipleFieldWrapper } from '../styled'
import { useProjects } from 'src/app/redux/projects'
import { useStaticData } from 'src/app/redux/static-data'
import { Input, Label, Select, Text } from 'src/components/Forms'
import { getRandomCharacters } from 'src/helpers/random'
import { useEnvironments } from 'src/redux/environments'
import { servers } from 'src/services/devopness'
import useServerOptions from 'src/services/hooks/serverOptions'
import { textDefinitions } from 'src/utils/text-definitions'

interface ProviderServerOSProps {
  providerName: string
}

function ProviderServerOS({ providerName }: ProviderServerOSProps) {
  const { formState, register, control, setValue, watch, getValues } =
    useFormContext()
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { staticData } = useStaticData()
  const cloudService = getValues('cloud_service')?.value
  const { serverOptions } = useServerOptions(cloudService)

  const providerSettings = useMemo(() => {
    const { providers } = staticData.cloudProviders

    if (Array.isArray(providers)) {
      return providers.find((provider) => provider.code === providerName)
    }
  }, [
    staticData.cloudProviders.providers,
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

  const validateMaxParallelActions: Validate = (value) => {
    const minValue = 0
    const maxValue = 65535
    const parsedValue = Number(value || 0)
    const notInteger = !Number.isInteger(parsedValue)

    if (parsedValue < minValue) {
      return `Value must be greater than or equal to ${minValue}`
    }
    if (parsedValue > maxValue) {
      return `Value must be less than or equal to ${maxValue}`
    }
    if (notInteger) {
      return 'Value must be an integer'
    }
    return true
  }

  const watchServername = watch('servername', '')
  const watchServerOs = watch('serverOs')
  const serverResourceData = serverOptions?.data?.resource_types?.find(
    ({ devopness_resource_type }) => 'server'
  )
  const supportedVersions = serverResourceData?.os?.find(
    (item) => watchServerOs.value === item.code
  )?.supported_versions

  useEffect(() => {
    setValue('osVersion', '')
  }, [
    watchServerOs,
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
        title="Name your server and choose an operating system (OS)"
        subTitle={`
          Devopness does not install any services in the background and will
          only access your server when you request it.
        `}
      />
      <MultipleFieldWrapper>
        <FieldWrapper size={35}>
          <Label
            help
            helpValue="Devopness currently only supports the Operating Systems listed in the selection field."
            value="Server OS"
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={
                  serverResourceData?.os?.map(({ code, name }) => ({
                    label: name,
                    value: code,
                    icon: code,
                  })) || []
                }
                error={formState.errors?.serverOs}
                {...controllerProps}
              />
            )}
            key="serverOs"
            name="serverOs"
            rules={{ required: true }}
            defaultValue=""
          />
        </FieldWrapper>
        <FieldWrapper size={60}>
          <Label
            help
            helpValue="The Operation System distribution version used in the server/virtual machine instance"
            value="OS version"
          />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={
                  supportedVersions?.map(({ os_version_code, name }) => ({
                    label: name,
                    value: os_version_code,
                  })) || []
                }
                error={formState.errors?.os_version_code}
                {...controllerProps}
              />
            )}
            key="os_version_code"
            name="os_version_code"
            rules={{ required: true }}
            defaultValue=""
          />
        </FieldWrapper>
      </MultipleFieldWrapper>

      <Label value={textDefinitions.input.name.label} />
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
        value="Max parallel actions"
        help
        helpValue="Maximum number of actions that can run in parallel on this server through Devopness pipelines.
        '0' means no limit of simultaneous actions.
        '1' means a single action will be started at a time to run on this server.
        Must be between 0 and 65535."
      />
      <Input
        type="number"
        name="maxParallelActions"
        min={0}
        max={65535}
        defaultValue={1}
        placeholder="0 (Unlimited), 1 (an action at a time) ... "
        error={formState.errors?.maxParallelActions}
        inputref={register({ validate: validateMaxParallelActions })}
      />
    </>
  )
}

export default ProviderServerOS
