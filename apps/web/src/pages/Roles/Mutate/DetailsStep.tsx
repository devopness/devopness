import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Label } from '@devopness/ui-react'

import { Input, Text, TextArea } from 'src/components/Forms'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type useRole from 'src/services/hooks/role'

type DetailsStepFormData = {
  name: string
  description?: string
}

interface DetailsStepProps {
  role: ReturnType<typeof useRole>['data']
}

function DetailsStep({ role }: DetailsStepProps) {
  const { register, formState } = useFormContext<DetailsStepFormData>()

  return (
    <>
      <Text
        title={`Edit ${label.roles} and access permissions to your ${label.project}`}
        subTitle={`
          ${label.roles} allow you to link to ${label.teams} in your ${label.project}, access
          specific operations that can be performed within an ${label.environment}.
        `}
      />

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        error={formState.errors?.name}
        inputref={register({
          required: true,
        })}
        defaultValue={role?.name}
      />

      <Label
        value="Description"
        isOptional
      />
      <TextArea
        type="text"
        key="description"
        name="description"
        error={formState.errors?.description}
        inputref={register()}
        defaultValue={role?.description}
      />
    </>
  )
}

export type { DetailsStepFormData }
export { DetailsStep }
