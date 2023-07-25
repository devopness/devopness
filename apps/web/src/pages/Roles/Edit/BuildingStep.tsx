import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { Input, Text, Label, TextArea } from '../../../components/Forms'

interface BuildingStepProps {
  name: string
  description: string
}

const BuildingStep = ({ name, description }: BuildingStepProps) => {
  const { register, formState, setValue } = useFormContext()

  useEffect(() => {
    setValue('name', name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    name,
  ])

  useEffect(() => {
    setValue('description', description)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    description,
  ])

  return (
    <>
      <Text
        title="Edit roles and access permissions to your project"
        subTitle={`
        Roles allow you to link to teams in your project, access specific operations that can be performed within an environment.
        `}
      />

      <Label value="Name" />
      <Input
        type="text"
        key="name"
        name="name"
        error={formState.errors?.name}
        inputref={register({ required: true })}
      />

      <Label value="Description (Optional)" />
      <TextArea
        type="text"
        key="description"
        name="description"
        error={formState.errors?.description}
        inputref={register()}
      />
    </>
  )
}

export default BuildingStep
