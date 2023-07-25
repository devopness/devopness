import React, { useEffect, useState, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { OriginStepProps } from './New.types'
import { ProvidersAcronym } from './New.types'
import { Img } from './styled'
import addServerImage from 'src/assets/images/add-server-image.png'
import type { OptionProps } from 'src/components/Forms'
import { Text, Label, Select, Illustration } from 'src/components/Forms'
import useLocation from 'src/hooks/useLocation'
import { useCloudProviders } from 'src/redux/cloud-providers'

const connectCloudProvider: OptionProps = {
  icon: 'cloudServer',
  label: 'Add cloud provider credential',
  value: 'add-cloud-provider',
  iconSize: 14,
  isCreateLink: true,
}

const getCredentialsActive = (credentials: SdkModels.Credential[]) => {
  const actives = credentials.filter((credential) => credential.active)
  return actives
}

const OriginStep = ({
  onChangeProvider,
  cloudProviderOptions,
  loadingProviders,
}: OriginStepProps) => {
  const [
    credentialOptions,
    setCredentialOptions,
  ] = useState<OptionProps[]>([])

  const { formState, control, watch, setValue } = useFormContext()

  const { navigate } = useLocation()

  const { credentials, fetchCredentials } = useCloudProviders()

  const watchProvisionSettings = watch('provision_settings')
  const watchCredentialId = watch('credential_id')

  const credentialsActive = useMemo(() => {
    if (Array.isArray(credentials.data)) {
      return getCredentialsActive(credentials.data)
    }

    return []
  }, [
    credentials.data,
  ])

  const getCredentialsOptions = (selectedProvider: string) => {
    const options: OptionProps[] = credentialsActive
      .filter(({ cloud_provider }) => {
        return cloud_provider && cloud_provider.code === selectedProvider
      })
      .map((credential) => ({
        value: credential.id,
        label: credential.name,
      }))

    return options
  }

  useEffect(() => {
    const provisionSettings = watchCredentialId?.value
    if (provisionSettings === 'add-cloud-provider') {
      navigate('/profile/cloud-providers/add')
    }
  }, [
    watchCredentialId,
  ])

  useEffect(() => {
    const provisionSettings = watchProvisionSettings?.value as ProvidersAcronym
    if (provisionSettings) {
      onChangeProvider(provisionSettings)

      if (provisionSettings !== ProvidersAcronym.SELF_HOSTED) {
        const credentialsOptions = getCredentialsOptions(provisionSettings)

        setValue('credential_id', null)
        setCredentialOptions([
          ...credentialsOptions,
          connectCloudProvider,
        ])
      }
      if (provisionSettings === ProvidersAcronym.SELF_HOSTED) {
        setCredentialOptions([])
      }
    }
  }, [
    watchProvisionSettings,
  ])

  useEffect(() => {
    fetchCredentials()
  }, [])

  return (
    <>
      <Text
        title="Create or connect a server"
        subTitle="Devopness can automatically provision a server on your cloud provider or connect to an existing server."
      />
      <Illustration>
        <Img src={addServerImage} />
      </Illustration>

      <Label value="Cloud provider" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={cloudProviderOptions}
            error={formState.errors?.provision_settings}
            isLoading={loadingProviders}
            {...controllerProps}
          />
        )}
        key="provision_settings"
        name="provision_settings"
        placeholder="Select..."
        rules={{ required: true }}
        defaultValue={null}
      />

      {credentialOptions.length > 0 && (
        <>
          <Label value="Credential" />
          <Controller
            control={control}
            render={({ ref, ...controllerProps }) => (
              <Select
                inputref={ref}
                options={credentialOptions}
                error={formState.errors?.credential_id}
                {...controllerProps}
              />
            )}
            key="credential_id"
            name="credential_id"
            placeholder="Select..."
            rules={{ required: true }}
            defaultValue={null}
          />
        </>
      )}
    </>
  )
}

export default OriginStep
