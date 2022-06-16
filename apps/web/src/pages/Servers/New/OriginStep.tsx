import React, { useEffect, useState, useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { OriginStepProps, ProvidersAcronym } from './New.types'

import { useCloudProviders } from 'src/redux/cloud-providers'
import {
  Text,
  Label,
  Select,
  OptionProps,
  Illustration,
} from 'src/components/Forms'
import useLocation from 'src/hooks/useLocation'

import addServerImage from 'src/assets/images/add-server-image.png'

import { Img } from './styled'

const connectCloudProvider: OptionProps = {
  icon: 'cloudServer',
  label: 'Add cloud provider',
  value: 'add-cloud-provider',
  iconSize: 14,
  isCreateLink: true,
}

const cloudProviderOptions: OptionProps[] = [
  {
    label: 'Amazon Web Services',
    icon: ProvidersAcronym.AWS,
    value: ProvidersAcronym.AWS,
  },
  {
    label: 'DigitalOcean',
    icon: ProvidersAcronym.DIGITAL_OCEAN,
    value: ProvidersAcronym.DIGITAL_OCEAN,
  },
  {
    label: 'Google Cloud Platform',
    icon: ProvidersAcronym.GCP,
    value: ProvidersAcronym.GCP,
  },
  {
    label: 'Custom (Connect an existing server)',
    icon: 'server',
    value: ProvidersAcronym.SELF_HOSTED,
    iconSize: 14,
  },
]

const getCredentialsActive = (credentials: SdkModels.Credential[]) => {
  const actives = credentials.filter((credential) => credential.active)
  return actives
}

const OriginStep = ({ onChangeProvider }: OriginStepProps) => {
  const [credentialOptions, setCredentialOptions] = useState<OptionProps[]>([])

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
  }, [credentials.data])

  const getCredentialsOptions = (providerSelected: 'aws' | 'digitalocean' | 'gcp') => {
    const options: OptionProps[] = credentialsActive
      .filter(({ provider }) => {
        if (provider) {
          return provider.code === providerSelected
        }
        return false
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
  }, [watchCredentialId])

  useEffect(() => {
    const provisionSettings = watchProvisionSettings?.value as ProvidersAcronym

    if (provisionSettings) {
      onChangeProvider(provisionSettings)

      if (provisionSettings !== ProvidersAcronym.SELF_HOSTED) {
        const credentialsOptions = getCredentialsOptions(provisionSettings)

        setValue('credential_id', null)
        setCredentialOptions([...credentialsOptions, connectCloudProvider])
      }
      if (provisionSettings === ProvidersAcronym.SELF_HOSTED) {
        setCredentialOptions([])
      }
    }
  }, [watchProvisionSettings])

  useEffect(() => {
    fetchCredentials()
  }, [])

  return (
    <>
      <Text
        title="Create or connect a server"
        subTitle={`
          With Devopness you can automatically provisioning a server from your cloud provider
          credentials or connect your existing server manually via SSH.
        `}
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
