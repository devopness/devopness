import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'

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
  const { control, formState } = useFormContext()

  return (
    <>
      <Label value="Environment" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputRef={ref}
            options={environmentOptions}
            error={formState.errors?.environment_id}
            isLoading={isLoading}
            isDisabled={disabled}
            {...controllerProps}
          />
        )}
        key="environment_id"
        name="environment_id"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export { EnvironmentSelector }
