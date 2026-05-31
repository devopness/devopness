import React, { useMemo } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Input } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { Label, SelectCustom, Text } from 'src/components/Forms'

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
  const { formState, register, control, errors, watch } = useFormContext()

  const authMethodOptions = useMemo(
    () =>
      authMethods.map((method) => {
        const label = method.auth_type_human_readable || method.auth_type
        return {
          label: label,
          labelDescription: method.hint || '',
          value: method.auth_type,
        }
      }),
    [
      authMethods,
      mode,
    ]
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
  }, [
    authMethods,
    authMethodOptions,
    currentAuthMethodValue,
  ])

  /**
   * Default name for new credentials using the format:
   * {provider}-YYYY-MM-DD-HH-mm (e.g. github-2024-03-20-13-21)
   *
   * Updates whenever provider changes to help users maintain consistent naming
   * across different source providers.
   */
  const defaultCredentialName = useMemo(() => {
    const timestamp = new Date()
      .toISOString()
      .slice(0, 16)
      .replace('T', '-')
      .replace(':', '-')
    return `${providerCode}-${timestamp}`
  }, [
    providerCode,
  ])

  return (
    <>
      <Text
        title={`Connect your ${providerLabel} account`}
        subTitle={`Choose how you want to connect ${providerLabel} to Devopness.`}
      />

      <Label
        value="Connection type"
        helpValue="The connection type determines how Devopness will connect to your account or organization."
      />
      <Controller
        control={control}
        render={({ ref, value, onChange, ...controllerProps }) => {
          // Convert string value to option object
          const selectedValue =
            typeof value === 'string'
              ? authMethodOptions.find((opt) => opt.value === value)
              : value

          return (
            <SelectCustom
              inputref={ref}
              options={authMethodOptions}
              error={formState.errors?.auth_method}
              disabled={mode === 'edit'}
              value={selectedValue}
              onChange={onChange}
              {...controllerProps}
            />
          )
        }}
        name="auth_method"
        key="auth_method"
        placeholder="Select..."
        rules={{
          required: true,
        }}
        defaultValue={defaultAuthMethod}
      />

      {/* Stable key prevents React from unmounting input when neighboring fields update */}
      <Input
        labelProps={{
          value: 'Name',
          helpValue: 'A name to easily identify your credential',
        }}
        key={credentialName ? `edit-${credentialName}` : defaultCredentialName}
        name="name"
        type="text"
        autoComplete="off"
        ref={register({
          required: true,
        })}
        error={errors?.name}
        defaultValue={credentialName ?? defaultCredentialName}
        disabled={mode === 'edit'}
      />
    </>
  )
}

export { AuthMethodStep }
