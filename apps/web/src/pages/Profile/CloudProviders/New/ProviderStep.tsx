import React from 'react'
import { Text, Label, Select } from 'src/components/Forms'
import { Controller, useFormContext } from 'react-hook-form'

import { CloudProviderForm, ProviderOption } from '.'

const cloudProvidersDefault: ProviderOption[] = [
  {
    label: 'Amazon Web Services',
    value: 'aws',
  },
  {
    label: 'Digital Ocean',
    value: 'digitalocean',
  },
]

const ProviderStep = () => {
  const { formState, control } = useFormContext<CloudProviderForm>()

  return (
    <>
      <Text
        title="Choose your Cloud Provider"
        subTitle={`
          Add new servers faster by launching instances directly from
          Devopness via credentials of your Cloud provider account!
        `}
      />
      <Label value="Source Provider" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={cloudProvidersDefault}
            error={formState.errors?.provider_name}
            placeholder="Select..."
            {...controllerProps}
          />
        )}
        name="provider_name"
        key="provider_name"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export default ProviderStep
