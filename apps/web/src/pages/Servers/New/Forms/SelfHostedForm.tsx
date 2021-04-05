import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Text, Label, Input, Select } from 'src/components/Forms'

import { StepDetails } from '../SpecificationsStep'

export const selfHostedStepDetails: StepDetails = {
  label: 'Self-hosted',
  validateFields: [
    'provider',
    'hostname',
    'ip_address',
    'ssh_port',
    'validate_web_public_access',
  ],
}

const SelfHostedForm = () => {
  const { errors, register, control } = useFormContext()

  return (
    <>
      <Text
        title="Connect and configure a server"
        subTitle={`
          To connect an existing server to Devopness, provide an IP and SSH for SSH access and make sure it's are using Ubuntu 18.
        `}
      />
      <Label value="Self-hosted" />

      <Label
        value="Hostname"
        help
        helpValue={`
          The hostname must not contain spaces, underscores, accented characters or uppercase letters.
        `}
      />
      <Input
        type="text"
        name="hostname"
        error={errors?.hostname}
        inputref={register({ required: true })}
      />

      <Label value="Public IP Address" />
      <Input
        type="text"
        name="ip_address"
        error={errors?.ip_address}
        inputref={register({ required: true })}
      />

      <Label value="SSH Port" />
      <Input
        type="number"
        removeArrows
        name="ssh_port"
        placeholder="22"
        error={errors?.ssh_port}
        inputref={register({ required: true })}
      />

      <Label value="OS" />
      <Controller
        as={<Select />}
        key="os"
        name="os"
        options={[{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }]}
        defaultValue={{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }}
        error={errors?.os}
        rules={{ required: true }}
        control={control}
        isDisabled
        blurInputOnSelect
      />

      <Label
        value="Validate web access to server"
        help
        helpValue={`
          Publish a simple landing page in the root domain of your web server
          to access via IP server.
        `}
      />
      <Controller
        as={<Select />}
        key="validate_web_public_access"
        name="validate_web_public_access"
        options={[
          { label: 'Yes', value: true },
          { label: 'No', value: false },
        ]}
        defaultValue={{
          label: 'Yes',
          value: true,
        }}
        error={errors?.validate_access_to_server}
        rules={{ required: true }}
        control={control}
        blurInputOnSelect
      />
    </>
  )
}

export default SelfHostedForm
