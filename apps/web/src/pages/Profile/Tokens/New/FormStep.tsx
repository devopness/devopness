import { Controller, useFormContext } from 'react-hook-form'

import { Label } from '@devopness/ui-react'

import { TokenHeader } from './TokenHeader'
import { Input } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import {
  UserPersonalAccessTokenAllowedExpiration,
  USER_PERSONAL_ACCESS_TOKEN_RECOMMENDED_EXPIRATION,
} from 'src/services/hooks/user'

type FormValues = {
  name: string
  expiration: UserPersonalAccessTokenAllowedExpiration
}

function FormStep() {
  const { register, errors, control } = useFormContext<FormValues>()

  /**
   * This is the expiration option that is recommended for use.
   */
  let recommendedExpiration: object = {}

  const allowedExpirations = Object.values(
    UserPersonalAccessTokenAllowedExpiration
  ).map((expiration) => {
    const option = {
      value: expiration,
      label: expiration,
    }

    if (expiration === USER_PERSONAL_ACCESS_TOKEN_RECOMMENDED_EXPIRATION) {
      recommendedExpiration = option
    }

    return option
  })

  return (
    <>
      <TokenHeader />
      <Label
        value="Name"
        helpValue={`What's this token for?`}
      />
      <Input
        key="token_name"
        name="name"
        type="text"
        placeholder="My token"
        error={errors?.name}
        inputref={register({
          required: true,
        })}
      />
      <Label
        value="Expiration"
        helpValue={`The token will expire on the selected date`}
      />

      <Controller
        control={control}
        name="expiration"
        rules={{
          required: true,
        }}
        defaultValue={recommendedExpiration}
        render={({ ref, ...fieldWithoutRef }) => (
          <Select<UserPersonalAccessTokenAllowedExpiration>
            key="token_expiration"
            options={allowedExpirations}
            error={errors?.expiration}
            inputref={ref}
            {...fieldWithoutRef}
          />
        )}
      />
    </>
  )
}

export { FormStep }
