import { Label } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import Select from 'src/components/Forms/Select'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'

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
  const { control, formState } = useFormContext()

  return (
    <>
      <Label
        value="Role"
        helpValue="Define what permissions the team will have. Examples: 'Project Admin' for full control, 'Developer' for deployment access, 'Read-Only Viewer' for monitoring only."
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={roleOptions}
            error={formState.errors?.role_id}
            isLoading={isLoading}
            {...controllerProps}
          />
        )}
        key="role_id"
        name="role_id"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export { RoleSelector }
