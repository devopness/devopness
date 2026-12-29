import { Input, Label, Select } from '@devopness/ui-react'
import { Controller, useFormContext } from 'react-hook-form'
import {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
} from 'src/utils/timeFormatters'

import { RoleField } from './RoleField'
import { TokenHeader } from './TokenHeader'
import type { TokenFormValues, TokenKind, TokenMode } from '.'

/** Expiration offered by default, matching the platform's recommended token lifetime. */
const DEFAULT_EXPIRATION_DAYS = ApiTokenExpirationInterval.DAYS_IN_MONTH

const NAME_HELP: Record<TokenMode, string> = {
  add: 'A unique name for this token',
  rotate: 'The name of the token stays the same',
}

const NAME_PLACEHOLDER: Record<TokenKind, string> = {
  'personal-access-token': 'My token',
  'project-api-token': 'Project X Token',
}

const ROLE_HELP: Record<TokenMode, string> = {
  add: 'The role defines the access permissions for this token',
  rotate: 'The role of the token stays the same',
}

const EXPIRATION_HELP: Record<TokenMode, string> = {
  add: 'The token will expire on the selected date',
  rotate: 'The rotated token will expire on the selected date',
}

interface FormStepProps {
  /** Whether this screen creates a token or rotates an existing one. */
  mode: TokenMode
  /** Kind of token being created or rotated. */
  kind: TokenKind
  /** Project that owns a Project API Token, needed to load roles on add. */
  projectId?: number
  /** Existing token name, shown read-only on rotate. */
  tokenName?: string
  /** Existing role name, shown read-only when rotating a Project API Token. */
  tokenRole?: string
}

/** Fields for creating or rotating a Personal Access Token or a Project API Token. */
function FormStep({
  mode,
  kind,
  projectId,
  tokenName,
  tokenRole,
}: FormStepProps) {
  const { register, control, formState } = useFormContext<TokenFormValues>()

  const isAdd = mode === 'add'
  const hasRole = kind === 'project-api-token'

  /** Expiration options derived from the platform's predefined intervals. */
  const allowedExpirations = Object.values(ApiTokenExpirationInterval)
    .filter(
      (value): value is ApiTokenExpirationInterval => typeof value === 'number'
    )
    .map((expiration) => ({
      value: getAPITokenExpirationDate(expiration),
      label: formatAPITokenExpirationLabel(expiration),
    }))

  /** Default selection in the expiration dropdown. */
  const recommendedExpiration =
    allowedExpirations.find(
      ({ value }) =>
        value === getAPITokenExpirationDate(DEFAULT_EXPIRATION_DAYS)
    ) ?? allowedExpirations[0]

  return (
    <>
      <TokenHeader
        kind={kind}
        mode={mode}
      />

      <Label
        value="Name"
        helpValue={NAME_HELP[mode]}
      />
      {isAdd ? (
        <Input
          key="token_name"
          type="text"
          placeholder={NAME_PLACEHOLDER[kind]}
          error={formState.errors?.name}
          {...register('name', { required: true })}
        />
      ) : (
        <Input
          key="token_name"
          name="name"
          type="text"
          value={tokenName ?? ''}
          readOnly
        />
      )}

      {hasRole && (
        <>
          <Label
            value="Role"
            helpValue={ROLE_HELP[mode]}
          />
          <RoleField
            mode={mode}
            projectId={projectId}
            tokenRole={tokenRole}
          />
        </>
      )}

      <Label
        value="Expiration"
        helpValue={EXPIRATION_HELP[mode]}
      />
      <Controller
        control={control}
        name="expiration"
        rules={{ required: true }}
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
