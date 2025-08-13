import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import type { OptionProps } from 'src/components/Forms'
import { Text, Label } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { useCredential } from 'src/services/hooks/credentials'
import type { Unwrap } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

type ProviderStepFormData = {
  provider_type: NonNullable<
    ReturnType<typeof useCredential>['data']
  >['provider_type']
  provider: OptionProps<
    NonNullable<ReturnType<typeof useCredential>['data']>['provider']['code']
  >
}

type ProviderStepProps = {
  credential: ReturnType<typeof useCredential>['data']
  providers: Array<
    Unwrap<
      React.ComponentPropsWithoutRef<typeof RadioInput>['data'][number] & {
        value: ProviderStepFormData['provider']['value']
        credential_type: ProviderStepFormData['provider_type']
      }
    >
  >
}

function ProviderStep({ credential, providers }: ProviderStepProps) {
  const { formState, register, setValue, clearErrors } =
    useFormContext<ProviderStepFormData>()

  useEffect(() => {
    register('provider_type')
    register('provider', {
      required: true,
    })
  }, [
    register,
  ])

  return (
    <>
      <Text
        title={`Select a ${label.credential} provider`}
        subTitle={`
          A ${label.credential} allow users in this environment to access
          services on the selected cloud provider or source provider, in
          a secure way, without the need of giving each user direct access
          to the provider account.
        `}
      />

      <Label
        value="Provider"
        helpValue={`
          The provider on which this ${label.credential} will be used.
          A provider can be a "cloud provider" (such as AWS, Azure,
          DigitalOcean, Google Cloud, Hetzner, etc) or a "git provider"/"source
          provider" (such as "Bitbucket", "GitHub", "GitLab", etc).
        `}
      />
      <RadioInput
        name="provider"
        error={formState.errors?.provider}
        inputProps={{
          onChange: (event) => {
            const selectedProvider = providers.find(
              (provider) => provider.value === event.target.value
            )

            if (!isDefined(selectedProvider)) return

            setValue('provider', selectedProvider)
            setValue('provider_type', selectedProvider.credential_type)
            clearErrors([
              'provider',
              'provider_type',
            ])
          },
          disabled: isDefined(credential),
          defaultChecked: isDefined(credential) ? true : undefined,
        }}
        data={
          isDefined(credential)
            ? [
                {
                  value: credential.provider.code,
                  label: credential.provider.code_human_readable,
                  icon: credential.provider.code,
                },
              ]
            : providers
        }
      />
    </>
  )
}

export type { ProviderStepFormData }
export default ProviderStep
