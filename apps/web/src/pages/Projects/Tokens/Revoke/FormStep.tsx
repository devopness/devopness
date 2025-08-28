import { useFormContext } from 'react-hook-form'

import { Label } from '@devopness/ui-react'

import { TokenHeader } from './TokenHeader'
import { Input } from 'src/components/Forms'

type FormValues = {
  name: string
}

function FormStep({ name }: FormValues) {
  const { errors, register } = useFormContext<FormValues>()

  return (
    <>
      <TokenHeader />
      <Label
        value={
          <>
            Confirm deletion by typing the token name below:{' '}
            <strong>{name}</strong>
          </>
        }
      />
      <Input
        key="token_name"
        name="name"
        type="text"
        error={errors?.name}
        inputref={register({
          required: true,
          validate: (value) => {
            if (value !== name) {
              return `The typed name must match the token name`
            }
          },
        })}
      />
    </>
  )
}

export { FormStep }
