import React, { useEffect } from 'react'
import { RadioSelectCards } from '@devopness/ui-react'
import { useFormContext, useWatch } from 'react-hook-form'
import type { OptionProps } from 'src/components/Forms'
import { Label, Text } from 'src/components/Forms'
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
      React.ComponentPropsWithoutRef<
        typeof RadioSelectCards
      >['data'][number] & {
        value: ProviderStepFormData['provider']['value']
        credential_type: ProviderStepFormData['provider_type']
      }
    >
  >
  selectedValue?: string
}

function ProviderStep({
  credential,
  providers,
  selectedValue,
}: ProviderStepProps) {
  const { formState, register, setValue, clearErrors } =
    useFormContext<ProviderStepFormData>()

  // We use useWatch to force the component to re-render when the 'provider' value
  // changes. This is necessary because the form is in 'onBlur' mode, and programmatic
  // changes via setValue wouldn't otherwise trigger an immediate visual update in
  // this component's mapped data (selected cards).
  const watchedProvider = useWatch({
    name: 'provider',
  }) as ProviderStepFormData['provider']
  const localSelectedValue = watchedProvider?.value ?? selectedValue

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
      <RadioSelectCards
        name="provider"
        error={formState.errors?.provider}
        inputProps={{
          onChange: (event) => {
            const selectedProviderOption = providers.find(
              (provider) => provider.value === event.target.value
            )

            if (!isDefined(selectedProviderOption)) return

            // We pass shouldValidate and shouldDirty to ensure the form state is updated
            // correctly and triggers the expected side effects/re-renders.
            setValue('provider', selectedProviderOption, {
              shouldValidate: true,
              shouldDirty: true,
            })
            setValue('provider_type', selectedProviderOption.credential_type, {
              shouldValidate: true,
              shouldDirty: true,
            })
            clearErrors([
              'provider',
              'provider_type',
            ])
          },
          disabled: isDefined(credential),
        }}
        data={
          isDefined(credential)
            ? [
                {
                  value: credential.provider.code,
                  label: credential.provider.code_human_readable,
                  icon: credential.provider.code,
                  checked: true,
                },
              ]
            : providers.map((provider) => ({
                ...provider,
                checked: provider.value === localSelectedValue,
              }))
        }
      />
    </>
  )
}

export type { ProviderStepFormData }
export default ProviderStep
