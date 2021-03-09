import React from 'react'
import { Text, Label, Select } from 'src/components/Forms'
import { Controller, useFormContext } from 'react-hook-form'

import { CloudProviderValues } from '.'

const ProviderStep = () => {
  const { errors } = useFormContext()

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
        title='Choose your Cloud Provider'
        subTitle={`
          Add new servers faster by launching instances directly from
          Devopness via credentials of your Cloud provider account!
        `}
      />
      <Label value='Source Provider' />
      <Controller
        render={props => <Select {...props} options={cloudProvidersDefault} />}
        defaultValue={null}
        name='provider_id'
        key='provider_id'
        options={cloudProvidersDefault}
        placeholder='Select...'
        error={errors?.provider_id}
        rules={{ required: true }}
      />
    </>
  )
}

export default ProviderStep
