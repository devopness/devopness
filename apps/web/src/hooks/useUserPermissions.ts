import type { ResourceType } from 'src/constants/resourceTypes'
import useEnvironment from 'src/services/hooks/environment'
import { useOrganization } from 'src/services/hooks/organizations/organization'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { failWhenUndefined, isDefined } from 'src/utils/type-guards'

/**
 * Type of a Operation a Role can receive to operate on a given a Resource
 */
type Operation =
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'restart'
  | 'reload'
  | 'start'
  | 'stop'
  | 'get_status'
  | 'deploy'
  | 'custom'
  | 'provision'
  | 'check_provisioned'
  | 'pipeline_change_step_user'
  | 'connect'
/**
 * Type of a Permission granted for a Role
 */
type Permission = `${ResourceType}:${Operation}`

type UseUserPermissionsProps = {
  shouldFetch?: boolean
  environmentId?: number | string
  projectId?: number | string
  organizationId?: number | string
}
function useUserPermissions(
  {
    shouldFetch,
    environmentId,
    projectId,
    organizationId,
  }: UseUserPermissionsProps = {
    shouldFetch: true,
  }
) {
  // shouldFetch defaults to true when undefined
  const shouldFetchResolved = shouldFetch !== false

  const {
    data: environment,
    isLoading: isLoadingEnv,
    isError: isErrorEnv,
  } = useEnvironment(
    shouldFetchResolved && isDefined(environmentId)
      ? int(environmentId)
      : undefined,
    {
      revalidateOnFocus: true,
    }
  )

  const {
    data: project,
    isLoading: isLoadingProject,
    isError: isErrorProject,
  } = useProject(
    shouldFetchResolved && isDefined(projectId) ? int(projectId) : undefined,
    {
      revalidateOnFocus: true,
    }
  )

  const {
    data: organization,
    isLoading: isLoadingOrg,
    isError: isErrorOrg,
  } = useOrganization(
    shouldFetchResolved && isDefined(organizationId)
      ? {
          organizationId,
          options: {
            revalidateOnFocus: true,
          },
        }
      : undefined
  )

  let isError = false
  let isLoading = false
  let currentUserPermissions: string[] = []

  if (isDefined(organizationId)) {
    isError = isErrorOrg
    isLoading = isLoadingOrg
    currentUserPermissions = organization?.current_user_permissions ?? []
  }

  if (isDefined(projectId)) {
    isError = isErrorProject
    isLoading = isLoadingProject
    currentUserPermissions = project?.current_user_permissions ?? []
  }

  if (isDefined(environmentId)) {
    isError = isErrorEnv
    isLoading = isLoadingEnv
    currentUserPermissions = environment?.current_user_permissions ?? []
  }

  const isUserAllowedTo = (
    permission: Permission | Omit<string, Permission>
  ) => {
    // TODO: Remove this workaround once the API exposes 'subnet:*' permissions in 'current_user_permissions'
    if ((permission as string).startsWith('subnet')) {
      permission = 'network:update'
    }

    return currentUserPermissions.includes(permission as string)
  }

  const formatPermissionToHumanReadable = (
    permission: Permission | Omit<string, Permission>
  ) => {
    const splittedPermission = permission.split(':')
    if (splittedPermission.length < 2) return undefined
    const [
      resource,
      operation,
    ] = splittedPermission
    return `${operation} ${resource}`
  }

  /**
   * Run callbackSucess if user has the required permission
   * @throws Error if user does not have required permission
   */
  const validateUserAction = ({
    permission,
    callbackSucess,
  }: {
    permission: Permission | Omit<string, Permission>
    callbackSucess: () => void
  }) => {
    const permissionHumanReadable =
      formatPermissionToHumanReadable(permission) ?? permission
    const errorMessage = `PermissionError: user cannot ${permissionHumanReadable}`

    failWhenUndefined(isUserAllowedTo(permission), errorMessage)

    callbackSucess()
  }

  return {
    isLoading,
    isError,
    isUserAllowedTo,
    validateUserAction,
    currentUserPermissions,
  }
}

export type { Operation, Permission }

export { useUserPermissions }
