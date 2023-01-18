import React from 'react'
import { Text, Label, Select } from 'src/components/Forms'
import { Controller, useFormContext } from 'react-hook-form'

export interface CloudProviderOptions {
  label: string
  value: string
}

interface ProviderProps {
  cloudProviders: CloudProviderOptions[]
  loadingProviders: boolean
}

const ProviderStep = ({
  cloudProviders,
  loadingProviders,
}: ProviderProps) => {
  const { formState, control } = useFormContext()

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
            error={formState.errors?.provider_code}
            isLoading={loadingProviders}
            placeholder="Select..."
            {...controllerProps}
          />
        )}
        name="provider_code"
        key="provider_code"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export default ProviderStep
