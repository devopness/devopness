import { Input, Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
} from 'src/utils/timeFormatters'

import { TokenHeader } from './TokenHeader'
import type { TokenFormProps } from '.'

const DEFAULT_EXPIRATION_VALUE = ApiTokenExpirationInterval.DAYS_IN_MONTH

function FormStep({ name, tokenRole }: { name: string; tokenRole: string }) {
  const { control } = useFormContext<TokenFormProps>()

  /**
   * This is the expiration option that is recommended for use.
   */
  const allowedExpirations = Object.values(ApiTokenExpirationInterval)
    .filter(
      (value): value is ApiTokenExpirationInterval => typeof value === 'number'
    )
    .map((expiration) => {
      const option = {
        value: getAPITokenExpirationDate(expiration),
        label: formatAPITokenExpirationLabel(expiration),
      }

      return option
    })
  const recommendedExpiration =
    allowedExpirations.find(
      ({ value }) =>
        value === getAPITokenExpirationDate(DEFAULT_EXPIRATION_VALUE)
    ) ?? allowedExpirations[0]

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
        render={({ field, fieldState }) => (
          <Select
            key="token_expiration"
            options={allowedExpirations}
            error={fieldState.error}
            {...field}
          />
        )}
      />
    </>
  )
}

export { FormStep }
