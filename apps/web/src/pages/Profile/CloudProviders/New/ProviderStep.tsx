import React from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { OptionProps } from 'src/components/Forms'
import { Text, Label, Select } from 'src/components/Forms'

type CloudProviderOptions = OptionProps<string>

type ProviderStepFormData = {
  cloud_provider_code: OptionProps<string>
}

interface ProviderProps {
  cloudProviders: CloudProviderOptions[]
  loadingProviders: boolean
}

function ProviderStep({ cloudProviders, loadingProviders }: ProviderProps) {
  const { formState, control } = useFormContext<ProviderStepFormData>()

  return (
    <>
      <Text
        title="Choose your Cloud Provider"
        subTitle={`
          Add new servers faster by launching instances directly from
          Devopness via credentials of your Cloud provider account!
        `}
      />
      <Label value="Cloud Provider" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={cloudProviders}
            error={formState.errors?.cloud_provider_code}
            isLoading={loadingProviders}
            placeholder="Select..."
            {...controllerProps}
          />
        )}
        name="cloud_provider_code"
        key="cloud_provider_code"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export type { CloudProviderOptions, ProviderStepFormData }
export default ProviderStep
