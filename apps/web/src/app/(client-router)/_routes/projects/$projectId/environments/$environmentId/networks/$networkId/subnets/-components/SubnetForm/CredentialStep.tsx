import React, { useEffect } from 'react'
import { Label } from '@devopness/ui-react'
import type { NestedValue } from 'react-hook-form'
import { Controller, useFormContext } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Illustration, Select, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { useFormValues } from 'src/hooks/useFormValues'
import type { useCredentials } from 'src/services/hooks/credentials'
import { isDefined } from 'src/utils/type-guards'

import { addSubnetImage } from '.'
import { Img } from './styled'

type CredentialStep = {
  provider:
    | React.ComponentPropsWithoutRef<typeof RadioInput>['data'][number]
    | undefined
  credentialOptions: OptionProps[]
}

type CredentialStepFormData = {
  credential_provider: NestedValue<OptionProps<string>>
  credential: NestedValue<
    OptionProps<
      ReturnType<typeof useCredentials>['data'][number]['id'] | 'add-credential'
    >
  >
}

function CredentialStep({ provider, credentialOptions }: CredentialStep) {
  const { control, formState, register, setValue } =
    useFormContext<CredentialStepFormData>()
  const formValues = useFormValues<CredentialStepFormData>()
  const providerOptions = [
    provider,
  ].filter(isDefined)

  useEffect(() => {
    register('credential_provider', {
      required: true,
    })
  }, [
    register,
  ])

  useEffect(() => {
    if (
      isDefined(provider) &&
      formValues.credential_provider?.value !== provider.value
    ) {
      setValue('credential_provider', provider)
    }
  }, [
    provider?.value,
    formValues.credential_provider?.value,
    setValue,
  ])

  return (
    <>
      <Text
        title={`Create a new ${label.subnet}`}
        subTitle="Create custom Virtual Private Clouds (VPCs)"
      />

      <Illustration>
        <Img src={addSubnetImage} />
      </Illustration>

      <Label value={label.cloudProvider} />
      <RadioInput
        data={providerOptions}
        key="credential_provider"
        name="credential_provider"
        error={formState.errors?.credential_provider}
        inputProps={{
          disabled: isDefined(provider),
          checked: isDefined(provider),
        }}
        isLoading={!isDefined(provider)}
      />

      <Label value={label.credential} />
      <Controller
        control={control}
        render={({ ref, value, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={credentialOptions}
            error={formState.errors?.credential}
            readOnly
            value={value ?? null}
            {...controllerProps}
          />
        )}
        key="credential"
        name="credential"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export { CredentialStep }
export type { CredentialStepFormData }
