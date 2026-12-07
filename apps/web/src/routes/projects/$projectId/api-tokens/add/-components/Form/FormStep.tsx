import { useEffect, useMemo } from 'react'
import { Input, Label, Select } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { Controller, useFormContext, useWatch } from 'react-hook-form-v7'
import { useProject } from 'src/services/hooks/project'
import { useRoles } from 'src/services/hooks/roles'
import {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
} from 'src/utils/timeFormatters'

import { TokenHeader } from './TokenHeader'
import type { ApiTokenFormProps } from '.'
const ADD_NEW_ID = 'ADD_NEW'
const getAddNewOption = (label: string) => ({
  label: label,
  value: ADD_NEW_ID,
  isCreateLink: true,
  icon: 'add',
})

const DEFAULT_EXPIRATION_VALUE = ApiTokenExpirationInterval.DAYS_IN_MONTH

interface FormStepProps {
  projectId: number
}

function FormStep({ projectId }: FormStepProps) {
  const navigate = useNavigate()
  const { register, formState, control } = useFormContext<ApiTokenFormProps>()

  const { data: project } = useProject(projectId)

  const urlSlug = project?.organization?.url_slug

  const { data: roles } = useRoles({ urlSlug })

  // Watch the role field for changes
  const selectedRole = useWatch<ApiTokenFormProps, 'role'>({
    control,
    name: 'role',
  })

  // Redirect to role add page when "Create a new role" is selected
  useEffect(() => {
    // The role dropdown can't be interacted with until roles have loaded,
    // which requires urlSlug to already be defined — this is just to satisfy
    // the route param's string type, not a real runtime guard
    if (!urlSlug) return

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
      getAddNewOption('Create a new role'),
    ],
    [roles]
  )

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
        placeholder="Project X Token"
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
        render={({ field, fieldState }) => (
          <Select
            key="role"
            options={roleOptions}
            error={fieldState.error}
            isLoading={false}
            {...field}
          />
        )}
      />
    </>
  )
}

export { FormStep }
