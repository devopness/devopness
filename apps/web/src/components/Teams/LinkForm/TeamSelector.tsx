import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import type { ResourceToTeamFormData } from './types'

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
  const { control } = useFormContext<ResourceToTeamFormData>()

  return (
    <>
      <Label
        value="Team"
        helpValue="Select which team will receive access. All team members will inherit the role's permissions."
      />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <Select
            options={teamOptions}
            error={fieldState.error}
            isLoading={isLoading}
            {...field}
          />
        )}
        key="team_id"
        name="team_id"
        rules={{
          required: true,
        }}
      />
    </>
  )
}

export { TeamSelector }
