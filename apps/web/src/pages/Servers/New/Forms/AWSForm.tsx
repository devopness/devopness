import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Text, Label, Input } from 'src/components/Forms'

import ProviderForm from './ProviderForm'

import { StepDetails } from '../New.types'

export const awsStepDetails: StepDetails = {
  label: 'Amazon Web Services',
  validateFields: ['region', 'instance', 'storage_size'],
}

const AWSForm = () => {
  const { errors, register } = useFormContext()

  return (
    <>
      <ProviderForm providerName="aws" />

      <Label
        value="Disk size EBS (GB)"
        help
        helpValue="Volume size must be at least 8 GB."
      />
      <Input
        type="number"
        name="storage_size"
        defaultValue="8"
        min="8"
        error={errors?.storage_size}
        inputref={register({ required: true })}
      />
    </>
  )
}

export default AWSForm
