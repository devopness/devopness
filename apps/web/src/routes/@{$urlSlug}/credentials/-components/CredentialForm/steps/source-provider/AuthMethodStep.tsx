import { useEffect, useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Label, Select, FormText, type OptionProps } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'

interface AuthMethodFormData {
  auth_method?: string | OptionProps<string>
}

interface AuthMethodStepProps {
  providerCode: string
  authMethods: SdkModels.SourceProviderAuthMethodSettings[]
  providerLabel?: string
  mode?: 'add' | 'edit'
  credentialName?: string
}

function AuthMethodStep({
  providerCode,
  authMethods,
  providerLabel = 'provider',
  mode = 'add',
  credentialName,
}: AuthMethodStepProps) {
  const { formState, control, setValue, watch } =
    useFormContext<AuthMethodFormData>()

  const authMethodOptions = useMemo(
    () =>
      authMethods.map((method) => {
        const label = method.auth_type_human_readable || method.auth_type
        return {
          label: label,
          labelDescription: method.hint || '',
          value: method.auth_type,
          iconSize: 11,
        }
      }),
    [authMethods, mode]
  )

  // Get current auth_method value (can be string or object)
  const currentAuthMethodValue = watch('auth_method')

  // Convert string value to option object for edit mode
  const defaultAuthMethod = useMemo(() => {
    // If we have a string value (from edit mode), find matching option
    if (typeof currentAuthMethodValue === 'string') {
      return authMethodOptions.find(
        (opt) => opt.value === currentAuthMethodValue
      )
    }

    // If we have an object value, use it directly
    if (
      currentAuthMethodValue &&
      typeof currentAuthMethodValue === 'object' &&
      'value' in currentAuthMethodValue
    ) {
      return currentAuthMethodValue
    }

    // Otherwise, select default/recommended method for add mode
    if (authMethods.length === 0) return undefined
    const recommendedMethod = authMethods.find((method) => method.recommended)
    const defaultMethod = recommendedMethod || authMethods[0]
    return authMethodOptions.find(
      (opt) => opt.value === defaultMethod.auth_type
    )
  }, [authMethods, authMethodOptions, currentAuthMethodValue])

  useEffect(() => {
    if (mode !== 'add' || currentAuthMethodValue || !defaultAuthMethod) return

    setValue('auth_method', defaultAuthMethod, {
      shouldValidate: true,
    })
  }, [currentAuthMethodValue, defaultAuthMethod, mode, setValue])

  return (
    <>
      <FormText
        title={`Connect your ${providerLabel} account`}
        subTitle={`Choose how you want to connect ${providerLabel} to Devopness.`}
      />

      <Label
        value="Connection type"
        helpValue="The connection type determines how Devopness will connect to your account or organization."
      />
      <Controller
        control={control}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => {
          // Convert string value to option object
          const selectedValue =
            typeof value === 'string'
              ? authMethodOptions.find((opt) => opt.value === value)
              : authMethodOptions.find((opt) => opt.value === value?.value)

          return (
            <Select
              options={authMethodOptions}
              error={fieldState.error ?? formState.errors?.auth_method}
              isDisabled={mode === 'edit'}
              placeholder="Select..."
              value={selectedValue}
              name={name}
              onBlur={onBlur}
              onChange={onChange}
            />
          )
        }}
        name="auth_method"
        key="auth_method"
        rules={{
          required: true,
        }}
        defaultValue={defaultAuthMethod}
      />
    </>
  )
}

export { AuthMethodStep }
