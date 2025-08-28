import { Controller, useFormContext } from 'react-hook-form'

import { Label } from '@devopness/ui-react'

import { TokenHeader } from './TokenHeader'
import { Input } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import {
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
  ApiTokenExpirationInterval,
} from 'src/utils/timeFormatters'

type FormValues = {
  expiration: string
  role: object & { value: number; label: string }
}

const DEFAULT_EXPIRATION_VALUE = ApiTokenExpirationInterval.DAYS_IN_MONTH

function FormStep({ name, tokenRole }: { name: string; tokenRole: string }) {
  const { errors, control } = useFormContext<FormValues>()

  /**
   * This is the expiration option that is recommended for use.
   */
  let recommendedExpiration: object = {}

  const allowedExpirations = Object.values(ApiTokenExpirationInterval)
    .filter(
      (value): value is ApiTokenExpirationInterval => typeof value === 'number'
    )
    .map((expiration) => {
      const option = {
        value: getAPITokenExpirationDate(expiration),
        label: formatAPITokenExpirationLabel(expiration),
      }

      if (expiration === DEFAULT_EXPIRATION_VALUE) {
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
        value={name}
        readOnly
      />

      <Label
        value="Role"
        helpValue={`The token will have the selected role`}
      />
      <Input
        key="token_role"
        name="role"
        type="text"
        value={tokenRole}
        readOnly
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
          <Select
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
