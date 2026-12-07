import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import type { TeamToResourceFormData } from './types'

interface ProjectSelectorProps {
  projectOptions: Array<{
    label: string
    value: string
    isCreateLink?: boolean
    icon?: string
  }>
  isLoading: boolean
}

function ProjectSelector({ projectOptions, isLoading }: ProjectSelectorProps) {
  const { control } = useFormContext<TeamToResourceFormData>()

  return (
    <>
      <Label value="Project" />
      <Controller
        control={control}
        render={({ field, fieldState }) => (
          <Select
            options={projectOptions}
            error={fieldState.error}
            isLoading={isLoading}
            {...field}
          />
        )}
        key="project_id"
        name="project_id"
        rules={{
          required: true,
        }}
      />
    </>
  )
}

export { ProjectSelector }
