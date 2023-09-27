import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Alert, Input, Label, Text } from 'src/components/Forms'

const RemoveStep: React.FC = () => {
  const { formState, register } = useFormContext()

  return (
    <>
      <Alert
        alertDescription="This will permanently remove."
        type="warning"
      />
      <Text
        title="Are you absolutely sure?"
        subTitle="Unexpected bad things will happen if you remove this item, all links it contains will be deleted."
      />
      <Label value="Remove this item" />
      <Input
        type="text"
        name="name"
        key="name"
        inputref={register()}
        readOnly
      />
      <Label value="Enter the name of this item" />
      <Input
        type="text"
        name="confirmName"
        key="confirmName"
        error={formState.errors?.confirmName}
        inputref={register({ required: true })}
      />
    </>
  )
}

export default RemoveStep
