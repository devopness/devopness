import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { useStaticData } from 'src/app/redux/static-data'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useNavigate from 'src/hooks/useLocation'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useRole from 'src/services/hooks/role'
import int from 'src/utils/int'

interface RoleDetailProps {
  roleId: string
  projectId: string
}

const RoleDetails = ({ roleId, projectId }: RoleDetailProps) => {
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
    const detailsToComponent: Details[] = permissions.map((permission) => {
      return {
        category: permission.human_readable,
        items: permission.permissions.map((item) => {
          return {
            label: item.human_readable,
            type: DetailsItemTypes.Boolean,
            value: role.permissions.includes(
              `${permission.resource_type}:${item.name}`
            ),
          }
        }),
      }
    })

    detailsToComponent.unshift({
      category: 'Role',
      items: [
        {
          label: 'Name',
          type: DetailsItemTypes.Text,
          value: role.name,
        },
        {
          label: 'Description',
          type: DetailsItemTypes.Text,
          value: role.description,
        },
      ],
    })

    detailsToComponent.push({
      category: 'Details',
      items: [
        {
          label: 'Last updated',
          type: DetailsItemTypes.Date,
          value: role.updated_at,
        },
        {
          label: 'Created at',
          type: DetailsItemTypes.Date,
          value: role.created_at,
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
