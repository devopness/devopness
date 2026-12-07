import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import type { LinkTeamFormData } from './types'

interface RoleSelectorProps {
  roleOptions: Array<{
    label: string
    labelDescription?: string
    value: string
    isCreateLink?: boolean
    icon?: string
  }>
  isLoading: boolean
}

function RoleSelector({ roleOptions, isLoading }: RoleSelectorProps) {
  const { control } = useFormContext<LinkTeamFormData>()

  return (
    <>
      <Label
        value="Role"
        helpValue="Define what permissions the team will have. Examples: 'Project Admin' for full control, 'Developer' for deployment access, 'Read-Only Viewer' for monitoring only."
      />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <Select
            options={roleOptions}
            error={fieldState.error}
            isLoading={isLoading}
            {...field}
          />
        )}
        key="role_id"
        name="role_id"
        rules={{
          required: true,
        }}
      />
    </>
  )
}

export { RoleSelector }
