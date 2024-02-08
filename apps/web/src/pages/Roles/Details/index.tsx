import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { useStaticData } from 'src/app/redux/static-data'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useNavigate from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useRole from 'src/services/hooks/role'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

interface RoleDetailProps {
  roleId: string
  projectId: string
}

function RoleDetails({ roleId, projectId }: RoleDetailProps) {
  const { navigate } = useNavigate()
  const { isLoading: loadingRoles, data: role } = useRole(Number(roleId))
  const [
    roleDetails,
    setRoleDetails,
  ] = useState<Details[]>([])
  const { data: project, isLoading: isLoadingProject } = useProject(
    int(projectId),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const {
    fetchPermissions,
    staticData: { permissions, loading: loadingPermissions },
  } = useStaticData()

  const formatDetailsToComponents = (
    role: SdkModels.Role,
    permissions: SdkModels.PermissionRelation[]
  ) => {
    const detailsToComponent: Details[] = permissions.map((permission) => ({
      label: permission.human_readable,
      items: permission.permissions.map((item) => ({
        label: item.human_readable,

        value: role.permissions.includes(
          `${permission.resource_type}:${item.name}`
        ),
      })),
    }))

    detailsToComponent.unshift({
      label: 'Role',
      items: [
        {
          label: 'Name',

          value: role.name,
        },
        {
          label: 'Description',

          value: role.description,
        },
      ],
    })

    detailsToComponent.push({
      label: 'Details',
      items: [
        {
          label: 'Last updated',

          value: formatDateTime(role.updated_at),
        },
        {
          label: 'Created at',

          value: formatDateTime(role.created_at),
        },
      ],
    })

    setRoleDetails(detailsToComponent)
  }

  useEffect(() => {
    fetchPermissions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (role && permissions) {
      formatDetailsToComponents(role, permissions)
    }
  }, [
    role,
    permissions,
  ])

  return loadingRoles ||
    loadingPermissions ||
    isLoadingProfile ||
    isLoadingProject ? (
    <Loading />
  ) : (
    <ViewDetails data={roleDetails} />
  )
}

export default RoleDetails
