import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'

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
      <Label
        value="Team"
        helpValue="Select which team will receive access. All team members will inherit the role's permissions."
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputRef={ref}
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
