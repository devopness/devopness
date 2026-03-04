import { Label } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import Select from 'src/components/Forms/Select'

interface TeamSelectorProps {
  teamOptions: Array<{
    label: string
    value: string
    isCreateLink?: boolean
    icon?: string
  }>
  isLoading: boolean
}

function TeamSelector({ teamOptions, isLoading }: TeamSelectorProps) {
  const { control, formState } = useFormContext()

  return (
    <>
      <Label value="Team" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={teamOptions}
            error={formState.errors?.team_id}
            isLoading={isLoading}
            {...controllerProps}
          />
        )}
        key="team_id"
        name="team_id"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export { TeamSelector }
