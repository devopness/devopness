import React from 'react'
import { useFormContext } from 'react-hook-form'

import ProjectHeader from './ProjectHeader'
import { Label, Input } from 'src/components/Forms'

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
        inputref={register({
          required: true,
        })}
      />
    </>
  )
}

export default FormStep
