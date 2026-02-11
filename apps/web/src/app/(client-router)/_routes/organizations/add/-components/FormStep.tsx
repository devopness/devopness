import { Input, Label } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'

import { FormHeader } from './FormHeader'

interface FormStepProps {
  userName: string
}

type FormValues = {
  name: string
  urlSlug: string
}

function FormStep(props: FormStepProps) {
  const { userName } = props

  const { register, errors, control } = useFormContext<FormValues>()

  return (
    <>
      <FormHeader />
      <Label
        value="Name"
        helpValue={`A unique name for this organization.`}
      />
      <Input
        key="organization_name"
        name="name"
        type="text"
        defaultValue={`${userName} Workspace`}
        placeholder="The name of your organization"
        error={errors?.name}
        ref={register({
          required: true,
        })}
      />
    </>
  )
}

export { FormStep }
