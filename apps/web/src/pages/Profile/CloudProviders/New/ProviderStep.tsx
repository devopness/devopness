import React from 'react'
import { Text, Label, Select } from 'src/components/Forms'
import { Controller, useFormContext } from 'react-hook-form'

import { CloudProviderValues } from '.'

const ProviderStep = () => {
  const { formState, control } = useFormContext()

  const cloudProvidersDefault = [
    {
      label: 'Amazon Web Services',
      value: CloudProviderValues.AWS,
    },
    {
      label: 'Digital Ocean',
      value: CloudProviderValues.DIGITAL_OCEAN,
    },
  ]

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
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={cloudProvidersDefault}
            error={formState.errors?.provider_id}
            placeholder="Select..."
            {...controllerProps}
          />
        )}
        name="provider_id"
        key="provider_id"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export default ProviderStep
