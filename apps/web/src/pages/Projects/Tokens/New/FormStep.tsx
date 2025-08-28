import { useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Label } from '@devopness/ui-react'
import { useParams } from '@reach/router'

import type { NewProjectAPITokenPageParams } from '.'
import { TokenHeader } from './TokenHeader'
import { Input } from 'src/components/Forms'
import Select from 'src/components/Forms/Select'
import { useRoles } from 'src/services/hooks/roles'
import int from 'src/utils/int'
import {
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
  ApiTokenExpirationInterval,
} from 'src/utils/timeFormatters'

type FormValues = {
  name: string
  expiration: string
  role: object & { value: number; label: string }
}
const ADD_NEW_ID = 'ADD_NEW'
const getAddNewOption = (label: string) => ({
  label: label,
  value: ADD_NEW_ID,
  isCreateLink: true,
  icon: 'add',
})

const DEFAULT_EXPIRATION_VALUE = ApiTokenExpirationInterval.DAYS_IN_MONTH

function FormStep() {
  const { projectId } = useParams<NewProjectAPITokenPageParams>()
  const { register, errors, control } = useFormContext<FormValues>()

  const { data: roles } = useRoles({
    projectId: int(projectId),
  })

  const roleOptions = useMemo(
    () => [
      ...roles.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })),
      getAddNewOption('Add role'),
    ],
    [
      roles,
    ]
  )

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
        helpValue={`A unique name for this token`}
      />
      <Input
        key="token_name"
        name="name"
        type="text"
        placeholder="Project X Token"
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
          <Select
            key="token_expiration"
            options={allowedExpirations}
            error={errors?.expiration}
            inputref={ref}
            {...fieldWithoutRef}
          />
        )}
      />

      <Label
        value="Role"
        helpValue={`The role defines the access permissions for this token`}
      />
      <Controller
        control={control}
        name="role"
        rules={{
          required: true,
        }}
        defaultValue={null}
        render={({ ref, ...controllerProps }) => (
          <Select
            key="role"
            inputref={ref}
            options={roleOptions}
            error={errors?.role}
            isLoading={false}
            {...controllerProps}
          />
        )}
      />
    </>
  )
}

export { FormStep }
