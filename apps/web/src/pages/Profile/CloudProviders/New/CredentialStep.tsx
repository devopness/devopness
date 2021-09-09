import React from 'react'
import { Text, Label, Input } from 'src/components/Forms'
import { useFormContext } from 'react-hook-form'

import { CloudProviderForm } from '.'

const CredentialStep = () => {
  const { errors, register, getValues } = useFormContext<CloudProviderForm>()
  const { provider_name } = getValues()
  const isAWS = provider_name && provider_name.value === 'aws'

  return (
    <>
      <Text
        title="Enter your credentials"
        subTitle={`
          It’s critical that your credential key have the permissions
          to create instances, otherwise Devopness will be unable to add new Servers.
        `}
      />
      <Label
        value="Name"
        help
        helpValue="A name to easily identify your credential"
      />
      <Input
        key="name"
        name="name"
        type="text"
        inputref={register({ required: true })}
        error={errors?.name}
      />
      <Label value="Key" />
      <Input
        key="access_key"
        name="access_key"
        type="text"
        inputref={register({ required: true })}
        error={errors?.access_key}
      />
      {isAWS && (
        <>
          <Label value="Secret" />
          <Input
            key="secret"
            name="secret"
            type="text"
            inputref={register({ required: true })}
            error={errors?.secret}
          />
        </>
      )}
    </>
  )
}

export default CredentialStep
