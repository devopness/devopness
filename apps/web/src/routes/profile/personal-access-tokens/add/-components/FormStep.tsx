import { Input, Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form-v7'
import {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
} from 'src/utils/timeFormatters'

import { TokenHeader } from './TokenHeader'
import type { NewTokenFormProps } from './AddNewTokenForm'

const DEFAULT_EXPIRATION_VALUE = ApiTokenExpirationInterval.DAYS_IN_MONTH

function FormStep() {
  const { register, formState, control } = useFormContext<NewTokenFormProps>()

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
        helpValue={`A unique name for this token`}
      />
      <Input
        key="token_name"
        type="text"
        placeholder="My token"
        error={formState.errors?.name}
        {...register('name', {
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
