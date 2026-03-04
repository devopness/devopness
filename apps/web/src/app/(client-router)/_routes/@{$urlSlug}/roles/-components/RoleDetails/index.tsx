import type { SdkModels } from '@devopness/sdk-js'
import { useStaticPermissions } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useRole from 'src/services/hooks/role'
import { formatDateTime } from 'src/utils/timeFormatters'

interface RoleDetailsProps {
  roleId: number
}

function RoleDetails({ roleId }: RoleDetailsProps) {
  const { data: role, isLoading: isLoadingRole } = useRole(roleId)
  const { data: staticPermissions, isLoading: isLoadingPermissions } =
    useStaticPermissions()

  const formatDetailsToComponent = (
    role: SdkModels.Role | undefined,
    permissions: SdkModels.PermissionRelation[]
  ) => {
    if (!role) return []

    // Create sections for each resource type with their permissions
    // Add "Permissions" suffix to prevent duplicate React keys (ViewDetails uses label as key)
    const permissionSections: Details[] = permissions.map((permission) => ({
      label: `${permission.human_readable} Permissions`,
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
          {
            label: 'Created By',
            value: role.created_by_user?.name,
          },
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
