'use client'

import type { ResourceType } from 'src/constants/resourceTypes'
import { useRoutes } from 'src/context/routes.context'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { failWhenUndefined } from 'src/utils/type-guards'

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
  environmentId?: string | number
}
function useUserPermissions(
  { shouldFetch, environmentId: environmentIdProp }: UseUserPermissionsProps = {
    shouldFetch: true,
  }
) {
  const { routes } = useRoutes()

  /**
   * Environment ID resolution strategy:
   *
   * 1. TanStack Router routes: Pass environmentId as a prop (required)
   *    - TanStack Router routes don't populate the useRoutes() context
   *    - PrivatePage extracts params from TanStack Router and passes them here
   *
   * 2. Legacy Reach Router routes: Use context (fallback)
   *    - Reach Router routes populate the useRoutes() context via setPath()
   *    - This fallback maintains backward compatibility
   *
   * TODO: After all routes are migrated to TanStack Router:
   *    - Remove the context fallback (environmentIdFromContext)
   *    - Make environmentId a required parameter
   *    - Update all callers to pass environmentId explicitly
   */
  const environmentIdFromContext =
    routes.params?.environmentId ??
    (routes.params?.collection === 'environments'
      ? routes.params?.collectionId
      : undefined)

  const environmentId = environmentIdProp ?? environmentIdFromContext

  // shouldFetch defaults to true when undefined
  const shouldFetchResolved = shouldFetch !== false

  const { data: environment, isLoading } = useEnvironment(
    shouldFetchResolved ? int(environmentId) : undefined,
    {
      revalidateOnFocus: true,
    }
  )

  const userPermissions = environment?.current_user_permissions ?? []

  const isUserAllowedTo = (permission: Permission | Omit<string, Permission>) =>
    userPermissions.includes(permission as string)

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
    isUserAllowedTo,
    validateUserAction,
  }
}

export type { Operation, Permission }

export { useUserPermissions }
