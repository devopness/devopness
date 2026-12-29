import { useEffect, useMemo } from 'react'
import { Input, Label, Select } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { useProject } from 'src/services/hooks/project'
import { useRoles } from 'src/services/hooks/roles'

import type { TokenFormValues, TokenMode } from '.'

/** Value of the option that opens the role creation page instead of selecting a role. */
const ADD_NEW_ROLE_ID = 'ADD_NEW'

interface RoleSelectProps {
  /** Project that owns the token being created. */
  projectId?: number
}

/** Role picker shown only when creating a Project API Token. */
function RoleSelect({ projectId }: RoleSelectProps) {
  const navigate = useNavigate()
  const { control } = useFormContext<TokenFormValues>()

  const { data: project } = useProject(projectId)

  /** Organization slug needed to load the role list; undefined while the project is loading. */
  const urlSlug = project?.organization?.url_slug
  const { data: roles } = useRoles({ urlSlug })

  /** Currently chosen role, watched to detect the "Create a new role" option. */
  const selectedRole = useWatch<TokenFormValues, 'role'>({
    control,
    name: 'role',
  })

  // Wait for urlSlug before redirecting; the dropdown cannot be used until roles load.
  useEffect(() => {
    if (!urlSlug || !projectId) return

    if (
      selectedRole &&
      'value' in selectedRole &&
      selectedRole.value === ADD_NEW_ROLE_ID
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
        value: ADD_NEW_ROLE_ID,
        isCreateLink: true,
        icon: 'add',
      },
    ],
    [roles]
  )

  return (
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
  )
}

interface RoleReadOnlyProps {
  /** Name of the role assigned to the token. */
  role?: string
}

/** Read-only role shown when rotating a Project API Token; the API does not allow role changes. */
function RoleReadOnly({ role }: RoleReadOnlyProps) {
  return (
    <Input
      key="token_role"
      name="role"
      type="text"
      value={role ?? ''}
      readOnly
    />
  )
}

interface RoleFieldProps {
  /** Add shows a role picker; rotate shows the existing role as read-only. */
  mode: TokenMode
  /** Project that owns the token, needed to load the role list on add. */
  projectId?: number
  /** Current role name, shown on rotate. */
  tokenRole?: string
}

/** Role input for Project API Tokens, rendered only for that kind of token. */
function RoleField({ mode, projectId, tokenRole }: RoleFieldProps) {
  if (mode === 'add') {
    return <RoleSelect projectId={projectId} />
  }

  return <RoleReadOnly role={tokenRole} />
}

export { RoleField }
