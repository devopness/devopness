import React from 'react'
import { Input } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Label } from 'src/components/Forms'

import ProjectHeader from './ProjectHeader'

function FormStep() {
  const { register, errors } = useFormContext()

  return (
    <>
      <ProjectHeader />
      <Label
        value="Name"
        helpValue={`The name of your project.`}
      />
      <Input
        key="project_name"
        name="name"
        type="text"
        placeholder="Company X Project"
        error={errors?.name}
        ref={register({
          required: true,
        })}
      />
    </>
  )
}

export default FormStep
