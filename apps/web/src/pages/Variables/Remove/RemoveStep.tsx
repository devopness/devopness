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
      <Label value="Remove this item" role="label" />
      <Input
        aria-label="variableName"
        type="text"
        name="variableName"
        key="variableName"
        inputref={register()}
        readOnly
        role="input"
      />
      <Label value="Enter the name of this item" role="label" />
      <Input
        aria-label="variableConfirmName"
        type="text"
        name="variableConfirmName"
        key="variableConfirmName"
        error={formState.errors?.confirmName}
        inputref={register({ required: true })}
        role="input"
      />
    </>
  )
}

export default RemoveStep
