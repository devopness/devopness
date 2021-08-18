import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Text, Label, Input } from 'src/components/Forms'

import ProviderForm from './ProviderForm'

import { StepDetails } from '../New.types'

export const awsStepDetails: StepDetails = {
  label: 'Cloud - AWS',
  validateFields: [
    'hostname',
    'validate_web_public_access',
    'cloud_service',
    'region',
    'os',
    'instance',
    'storage_size',
  ],
}

const AWSForm = () => {
  const { errors, register } = useFormContext()

  return (
    <>
      <Text
        title="Provisioning and setup a server"
        subTitle={`
          The credential is gonna be used to provision a server and, after that,
          make the setup to permit Devopness help you in your daily basis work.
        `}
      />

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
