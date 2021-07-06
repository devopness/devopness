import React, { useCallback, useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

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

export enum DefaultSelectOptions {
  EXISTING_SERVER = 'self-hosted',
  ADD_CLOUD_PROVIDER = 'add-cloud-provider',
}

const connectExistingServerOption: OptionProps = {
  icon: 'server',
  iconSize: 14,
  label: 'Connect a existing server',
  value: DefaultSelectOptions.EXISTING_SERVER,
  isCreateLink: true,
}

const connectCloudProvider: OptionProps = {
  icon: 'cloudServer',
  label: 'Connect a new cloud provider',
  value: DefaultSelectOptions.ADD_CLOUD_PROVIDER,
  isCreateLink: true,
}

interface OriginStepProps {
  onCredentialIdChange: (credentialId: string) => void
}

const OriginStep = ({ onCredentialIdChange }: OriginStepProps) => {
  const { formState, control, watch } = useFormContext()
  const { navigate } = useLocation()

  const { credentials, fetchCredentials } = useCloudProviders()

  const [cloudProviderOptions, setCloudProviderOptions] = useState<
    OptionProps[]
  >([connectCloudProvider])

  const watchCredentialId = watch('credential_id')

  const handleCloudProviderOptions = useCallback(() => {
    if (credentials.data === null) {
      return
    }

    const options: OptionProps[] = credentials.data
      .filter((credential) => credential.active)
      .map((credential) => ({
        icon: `${credential.provider?.acronym}`,
        value: String(credential.id),
        label: credential.name,
      }))

    options.push(connectExistingServerOption)
    options.push(connectCloudProvider)

    setCloudProviderOptions(options)
  }, [credentials.data])

  const handleCredentialIdSelected = useCallback(() => {
    if (!watchCredentialId || !watchCredentialId.value) {
      return
    }

    onCredentialIdChange(watchCredentialId.value)

    if (watchCredentialId.value === DefaultSelectOptions.ADD_CLOUD_PROVIDER) {
      navigate('/profile/cloud-providers/add')
    }
  }, [watchCredentialId])

  useEffect(() => {
    fetchCredentials()
  }, [])

  useEffect(() => {
    handleCloudProviderOptions()
  }, [credentials.data, handleCloudProviderOptions])

  useEffect(() => {
    handleCredentialIdSelected()
  }, [watchCredentialId, handleCredentialIdSelected])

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
      <Label value="Provision type" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={cloudProviderOptions}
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
  )
}

export default OriginStep
