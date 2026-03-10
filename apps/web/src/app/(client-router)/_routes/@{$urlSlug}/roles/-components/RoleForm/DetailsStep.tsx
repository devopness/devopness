import React from 'react'
import { Input, Label } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Text, TextArea } from 'src/components/Forms'
import type useRole from 'src/services/hooks/role'

type DetailsStepFormData = {
  name: string
  description?: string
}

interface DetailsStepProps {
  role: ReturnType<typeof useRole>['data']
  mode: 'add' | 'edit'
}

function DetailsStep({ role, mode }: DetailsStepProps) {
  const { register, formState } = useFormContext<DetailsStepFormData>()
  const isAddMode = mode === 'add'

  return (
    <>
      <Text
        title={isAddMode ? 'Create a role' : 'Edit role'}
        subTitle="In Devopness, roles define permissions that control what actions team members can perform. Roles are used to link teams to organizations, projects, or environments with specific access levels."
      />

      <Label
        value="Name"
        helpValue="A name that describes this role's purpose. Examples: 'Project Admin', 'Developer', 'Read-Only Viewer', 'Database Manager', 'DevOps Engineer'."
      />
      <Input
        type="text"
        key="name"
        name="name"
        error={formState.errors?.name}
        ref={register({
          required: true,
        })}
        defaultValue={role?.name}
        placeholder="Project Admin"
      />

      <Label
        value="Description"
        isOptional
        helpValue="Explain what this role can do. Examples: 'Can deploy applications and manage environments', 'Read-only access for monitoring', 'Full database configuration access'."
      />
      <TextArea
        type="text"
        key="description"
        name="description"
        error={formState.errors?.description}
        inputref={register()}
        defaultValue={role?.description}
        placeholder="Can deploy applications and manage environment settings"
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
