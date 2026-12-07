import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import type { TeamToResourceFormData } from './types'

interface EnvironmentSelectorProps {
  environmentOptions: Array<{
    label: string
    value: string
    isCreateLink?: boolean
    icon?: string
  }>
  isLoading: boolean
  disabled?: boolean
}

function EnvironmentSelector({
  environmentOptions,
  isLoading,
  disabled,
}: EnvironmentSelectorProps) {
  const { control } = useFormContext<TeamToResourceFormData>()

  return (
    <>
      <Label value="Environment" />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <Select
            options={environmentOptions}
            error={fieldState.error}
            isLoading={isLoading}
            isDisabled={disabled}
            {...field}
          />
        )}
        key="environment_id"
        name="environment_id"
        rules={{
          required: true,
        }}
      />
    </>
  )
}

export { EnvironmentSelector }
