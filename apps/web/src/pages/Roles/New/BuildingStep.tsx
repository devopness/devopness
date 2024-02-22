import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Input, Text, Label, TextArea } from '../../../components/Forms'

const BuildingStep = () => {
  const { register, formState } = useFormContext()

  return (
    <>
      <Text
        title="Add roles and manage access permissions to your project"
        subTitle={`
        Roles allow you to link to teams in your project, access specific operations that can be performed within an environment.
        `}
      />

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="Manager"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label value="Description (Optional)" />
      <TextArea
        type="text"
        key="description"
        name="description"
        placeholder="Add a description to this role"
        error={formState.errors?.description}
        inputref={register()}
      />
    </>
  )
}

export default BuildingStep
