import { Label } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import Select from 'src/components/Forms/Select'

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
            inputref={ref}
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
