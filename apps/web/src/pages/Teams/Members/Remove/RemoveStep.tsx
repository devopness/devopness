import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Alert, Input, Label, Text } from 'src/components/Forms'

const RemoveStep: React.FC = () => {
  const { formState, register } = useFormContext()

  return (
    <>
      <Alert alertDescription="This will permanently remove." type="warning" />
      <Text
        title="Are you absolutely sure?"
        subTitle="Unexpected bad things will happen if you remove this item, all links it contains will be deleted."
      />
      <Label value="Remove this item" role={'label'} />
      <Input
        aria-label="teamMemberName"
        inputref={register()}
        key="teamMemberName"
        name="teamMemberName"
        readOnly
        role="input"
        type="text"
      />
      <Label value="Enter the name of this item" role={'label'} />
      <Input
        aria-label="teamMemberConfirmName"
        error={formState.errors?.confirmName}
        inputref={register({ required: true })}
        key="teamMemberConfirmName"
        name="teamMemberConfirmName"
        role="input"
        type="text"
      />
    </>
  )
}

export default RemoveStep
