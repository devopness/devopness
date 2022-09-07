import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Input, Text, Label, TextArea } from '../../../components/Forms'

const PermissionsStep = () => {
  const { register, formState } = useFormContext()

  return (
    <>
      <Text
        title="Access permissions for members of this role"
        subTitle={`
        Check which operations will be allowed on each resource in an environment.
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

export default PermissionsStep
