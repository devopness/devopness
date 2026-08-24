import { Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'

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
  const { control, formState } = useFormContext()

  return (
    <>
      <Label value="Project" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputRef={ref}
            options={projectOptions}
            error={formState.errors?.project_id}
            isLoading={isLoading}
            {...controllerProps}
          />
        )}
        key="project_id"
        name="project_id"
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export { ProjectSelector }
