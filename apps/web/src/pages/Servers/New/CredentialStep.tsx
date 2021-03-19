import { SdkModels } from '@devopness/sdk-js'
import React, { useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Text, Label, Select, Input } from '../../../components/Forms'

interface CredentialStepProps {
  providers: SdkModels.Provider[];
  onboarding: boolean;
}

interface OptionsProps {
  label: string;
  value: string | number;
}

const CredentialStep = (props: CredentialStepProps) => {
  const [providerOptions, setProviderOptions] = useState<OptionsProps[]>()

  const {
    control,
    register,
    formState
  } = useFormContext()

  useEffect(() => {
    if (props.providers.length) {
      const options: OptionsProps[] = props.providers.map((provider) => ({
        label: provider?.human_readable,
        value: provider?.value,
      }))

      setProviderOptions(options)
    }
  }, [props.providers])

  return (
    <>
      <Text
        title='We need your credentials and remember that we require Ubuntu (18.04)'
        subTitle={`
          We only support the Ubuntu (18.04) variation if you have not yet installed it
          on your machine, please install it before entering your server access credentials.
        `}
      />

      <Label value='Provider' />
      <Controller
        control={control}
        render={(controllerProps) => (<Select
          options={providerOptions}
          error={formState.errors?.blueprint?.provider || formState.errors?.provider}
          {...controllerProps}
        />)}
        key='provider'
        name='provider'
        defaultValue={null}
        rules={{ required: true }}
      />

      <Label
        value='Server name'
        help
        helpValue={`
          The hostname must not contain spaces, underscores, accented characters or
          uppercase letters.
        `}
      />
      <Input
        type='text'
        name='hostname'
        error={formState.errors?.hostname}
        inputref={register({ required: true })}
      />

      <Label value='Public IP Address' />
      <Input
        type='text'
        name='ip_address'
        error={formState.errors?.ip_address}
        inputref={register({ required: true })}
      />

      <Label value='SSH Port' />
      <Input
        type='number'
        removeArrows
        name='ssh_port'
        error={formState.errors?.ssh_port}
        inputref={register({ required: true })}
      />

      <Label
        value='Validate web access to server'
        help
        helpValue={`
          Publish a simple landing page in the root domain of your web server
          to access via IP server.
        `}
      />
      <Controller
        control={control}
        render={(controllerProps) => (<Select
          options={[
            { label: 'Yes', value: true },
            { label: 'No', value: false },
          ]}
          defaultValue={{
            label: 'Yes',
            value: true
          }}
          error={formState.errors?.validate_access_to_server}
          readOnly={props.onboarding}
          blurInputOnSelect
          {...controllerProps}
        />)}
        key='validate_web_public_access'
        name='validate_web_public_access'
        rules={{ required: true }}
      />
    </>
  )
}

export default CredentialStep
