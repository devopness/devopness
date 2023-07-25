import { useRoutes } from 'src/redux/routes'
import useEnvironment from 'src/services/hooks/environment'
import int from 'src/utils/int'
import { failWhenUndefined } from 'src/utils/type-guards'

export default function useUserPermissions() {
  const { routes } = useRoutes()
  const environmentId =
    routes.params?.environmentId || routes.params?.collectionId

  const { data: environment, isLoading } = useEnvironment(int(environmentId), {
    revalidateOnFocus: true,
  })

  const userPermissions = environment?.current_user_permissions ?? []

  const isUserAllowedTo = (permission: string) =>
    userPermissions.includes(permission)

  const formatPermissionToHumanReadable = (permission: string) => {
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
    permission: string
    callbackSucess: Function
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
