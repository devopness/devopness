import type { SdkModels } from '@devopness/sdk-js'
import { useStaticPermissions } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useRole from 'src/services/hooks/role'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

function RoleDetails() {
  const { roleId } = useParams({ from: '/projects/$projectId/roles/$roleId/' })
  const { data: role, isLoading: isLoadingRole } = useRole(int(roleId))
  const { data: staticPermissions, isLoading: isLoadingPermissions } =
    useStaticPermissions()

  const formatDetailsToComponent = (
    role: SdkModels.Role | undefined,
    permissions: SdkModels.PermissionRelation[]
  ) => {
    if (!role) return []

    // Create sections for each resource type with their permissions
    const permissionSections: Details[] = permissions.map((permission) => ({
      label: permission.human_readable,
      items: permission.permissions.map((item) => ({
        label: item.human_readable,
        value: role.permissions.includes(
          `${permission.resource_type}:${item.name}`
        ),
      })),
    }))

    // Add role info section at the beginning
    const detailsToComponent: Details[] = [
      {
        label: 'Role',
        items: [
          {
            label: 'Name',
            value: role.name,
          },
          {
            label: 'Description',
            value: role.description ?? '-',
          },
        ],
      },
      ...permissionSections,
      {
        label: 'Details',
        items: [
          {
            label: 'Created at',
            value: formatDateTime(role.created_at),
          },
          {
            label: 'Updated at',
            value: formatDateTime(role.updated_at),
          },
          // TO DO: display the user who created the role, once project RBAC phase 4 is completed and roles return
          // the SDK `Role` model exposes the role creator
          // {
          //   label: 'Created By',
          //   value: role.created_by_user?.name,
          // },
        ],
      },
    ]

    return detailsToComponent
  }

  if (isLoadingRole || isLoadingPermissions || !role || !staticPermissions) {
    return <Loading />
  }

  return (
    <ViewDetails data={formatDetailsToComponent(role, staticPermissions)} />
  )
}

export { RoleDetails }
