import { Label } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import Select from 'src/components/Forms/Select'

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
            inputref={ref}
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
