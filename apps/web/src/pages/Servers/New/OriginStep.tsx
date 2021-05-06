import React, { useCallback, useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { useCloudProviders } from 'src/redux/cloud-providers'
import { Text, Label, Select, OptionProps } from 'src/components/Forms'
import useLocation from 'src/hooks/useLocation'

export enum DefaultSelectOptions {
  EXISTING_SERVER = 'self-hosted',
  ADD_CLOUD_PROVIDER = 'add-cloud-provider',
}

const connectExistingServerOption: OptionProps = {
  label: 'Connect a existing server',
  value: DefaultSelectOptions.EXISTING_SERVER,
}

const connectCloudProvider: OptionProps = {
  icon: 'add',
  label: 'Connect a cloud provider',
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
      <Label value="Source Provider" />
      <Controller
        control={control}
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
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
