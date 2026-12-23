import { useEffect, useMemo } from 'react'
import { Input, Label, Select } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { useProject } from 'src/services/hooks/project'
import { useRoles } from 'src/services/hooks/roles'
import {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
} from 'src/utils/timeFormatters'

import { TokenHeader } from './TokenHeader'
import type { TokenFormProps, TokenFormValues, TokenKind, TokenMode } from '.'

const ADD_NEW_ID = 'ADD_NEW'
const DEFAULT_EXPIRATION_VALUE = ApiTokenExpirationInterval.DAYS_IN_MONTH

interface FormStepProps {
  kind: TokenKind
  mode: TokenMode
  projectId?: number
  tokenName?: string
  tokenRole?: string
}

function FormStep({
  kind,
  mode,
  projectId,
  tokenName,
  tokenRole,
}: FormStepProps) {
  const navigate = useNavigate()
  const { register, control, formState } = useFormContext<TokenFormValues>()
  const isAdd = mode === 'add'
  const hasRole = kind === 'api-token'

  const { data: project } = useProject(projectId)
  const urlSlug = project?.organization?.url_slug
  // Only project-token creation needs the role list; fetching it on rotate would add
  // an unused request whose failure can replace the rotation screen.
  const { data: roles } = useRoles({
    urlSlug: isAdd && hasRole ? urlSlug : undefined,
  })

  const selectedRole = useWatch<TokenFormValues, 'role'>({
    control,
    name: 'role',
  })

  // The role dropdown can't be interacted with until roles have loaded,
  // which requires urlSlug to already be defined.
  useEffect(() => {
    if (!urlSlug || !projectId) return

    if (
      selectedRole &&
      'value' in selectedRole &&
      selectedRole.value === ADD_NEW_ID
    ) {
      navigate({
        to: '/@{$urlSlug}/roles/add',
        params: { urlSlug },
        search: {
          returnTo: `/projects/${projectId}/api-tokens/add`,
        },
      })
    }
  }, [selectedRole, navigate, projectId, urlSlug])

  const roleOptions = useMemo(
    () => [
      ...roles.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })),
      {
        label: 'Create a new role',
        value: ADD_NEW_ID,
        isCreateLink: true,
        icon: 'add',
      },
    ],
    [roles]
  )

  const allowedExpirations = Object.values(ApiTokenExpirationInterval)
    .filter(
      (value): value is ApiTokenExpirationInterval => typeof value === 'number'
    )
    .map((expiration) => ({
      value: getAPITokenExpirationDate(expiration),
      label: formatAPITokenExpirationLabel(expiration),
    }))

  const recommendedExpiration =
    allowedExpirations.find(
      ({ value }) =>
        value === getAPITokenExpirationDate(DEFAULT_EXPIRATION_VALUE)
    ) ?? allowedExpirations[0]

  return (
    <>
      <TokenHeader
        kind={kind}
        mode={mode}
      />
      <Label
        value="Name"
        helpValue={
          isAdd
            ? 'A unique name for this token'
            : 'The name of the token stays the same'
        }
      />
      {isAdd ? (
        <Input
          key="token_name"
          type="text"
          placeholder={hasRole ? 'Project X Token' : 'My token'}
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
            helpValue={
              isAdd
                ? 'The role defines the access permissions for this token'
                : 'The role of the token stays the same'
            }
          />
          {isAdd ? (
            <Controller
              control={control}
              name="role"
              rules={{ required: true }}
              defaultValue={null}
              render={({ field, fieldState }) => (
                <Select
                  key="role"
                  options={roleOptions}
                  error={fieldState.error}
                  {...field}
                />
              )}
            />
          ) : (
            <Input
              key="token_role"
              name="role"
              type="text"
              value={tokenRole ?? ''}
              readOnly
            />
          )}
        </>
      )}

      <Label
        value="Expiration"
        helpValue={
          isAdd
            ? 'The token will expire on the selected date'
            : 'The rotated token will expire on the selected date'
        }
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
export type { TokenFormProps }
