import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Input } from '@devopness/ui-react'

import ProjectHeader from './ProjectHeader'
import { Label } from 'src/components/Forms'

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
