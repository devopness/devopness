import React, { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { addNetworkImage } from '.'
import { Img } from './styled'
import type { OptionProps } from 'src/components/Forms'
import { Select, Text, Label, Illustration } from 'src/components/Forms'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import useLocation from 'src/hooks/useLocation'

const connectCloudProvider: OptionProps = {
  icon: 'cloudServer',
  label: 'Add cloud provider credential',
  value: 'add-cloud-provider',
  iconSize: 14,
  isCreateLink: true,
}

type CloudProviderStepProps = {
  cloudProvider: OptionProps[]
  credentials: OptionProps[]
}
function CloudProviderStep({
  cloudProvider,
  credentials,
}: CloudProviderStepProps) {
  const { control, formState, watch, setValue } = useFormContext()
  const cloudProviderIsSelected = formState.isDirty
  const watchCloudProvider = watch('cloudProvider')
  const watchCredential = watch('credential')
  const { navigate } = useLocation()

  useEffect(() => {
    setValue('credential', null)
    setValue('region', null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchCloudProvider,
  ])

  useEffect(() => {
    const provisionSettings = watchCredential?.value
    if (provisionSettings === 'add-cloud-provider') {
      navigate('/profile/cloud-providers/add')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchCredential,
  ])

  return (
    <>
      <Text
        title="Create Network"
        subTitle="Create custom Virtual Private Clouds (VPCs)"
      />

      <Illustration>
        <Img src={addNetworkImage} />
      </Illustration>

      <Label value="Cloud Provider" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={cloudProvider}
            error={formState.errors?.cloudProvider}
            {...controllerProps}
          />
        )}
        key="cloudProvider"
        name="cloudProvider"
        rules={{ required: true }}
        defaultValue={null}
      />
      <ConditionalComponent condition={cloudProviderIsSelected}>
        <Label value="Credential" />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Select
              inputref={ref}
              options={[
                ...credentials,
                connectCloudProvider,
              ]}
              error={formState.errors?.credential}
              {...controllerProps}
            />
          )}
          key="credential"
          name="credential"
          rules={{ required: true }}
          defaultValue={null}
        />
      </ConditionalComponent>
    </>
  )
}

export { CloudProviderStep }
