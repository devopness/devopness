import React from 'react'
import { useFormContext } from 'react-hook-form'

import ProjectHearder from './ProjectHearder'

import { Label, Input } from 'src/components/Forms'

const FormStep = () => {
  const { register, errors } = useFormContext()

  return (
    <>
      <ProjectHearder />
      <Label value="Project name" />
      <Input
        key="project_name"
        name="name"
        type="text"
        error={errors?.name}
        inputref={register({ required: true })}
      />
    </>
  )
}

export default FormStep
