import { useEffect, useMemo } from 'react'
import { Input, Label } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import Select from 'src/components/Forms/Select'
import { useProject } from 'src/services/hooks/project'
import { useRoles } from 'src/services/hooks/roles'
import {
  ApiTokenExpirationInterval,
  formatAPITokenExpirationLabel,
  getAPITokenExpirationDate,
} from 'src/utils/timeFormatters'

import { TokenHeader } from './TokenHeader'

type FormValues = {
  name: string
  expiration: string
  role: object & { value: number | string; label: string }
}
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
  const { register, errors, control } = useFormContext<FormValues>()

  const { data: project } = useProject(projectId)

  const urlSlug = project?.organization?.url_slug

  const { data: roles } = useRoles({ urlSlug })

  // Watch the role field for changes
  const selectedRole = useWatch({
    control,
    name: 'role',
  }) as FormValues['role'] | undefined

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
  }, [
    selectedRole,
    navigate,
    projectId,
    urlSlug,
  ])

  const roleOptions = useMemo(
    () => [
      ...roles.map(({ name: label, id }) => ({
        label,
        value: String(id),
      })),
      getAddNewOption('Create a new role'),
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
        ref={register({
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
