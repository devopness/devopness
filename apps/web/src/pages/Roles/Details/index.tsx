import React, { useEffect, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import { useStaticData } from 'src/app/redux/static-data'
import ViewDetails, {
  Details,
  DetailsItemTypes,
} from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useRole from 'src/services/hooks/role'

interface RoleDetailProps {
  roleId: string
}

const RoleDetails = ({ roleId }: RoleDetailProps) => {
  const { isLoading: loadingRoles, role } = useRole(Number(roleId))
  const [roleDetails, setRoleDetails] = useState<Details[]>([])

  const {
    fetchPermissions,
    staticData: { permissions, loading: loadingPermissions },
  } = useStaticData()

  const formatDetailsToComponents = (
    role: SdkModels.Role,
    permissions: SdkModels.Permission[]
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
      formatDetailsToComponents(role.data, permissions)
    }
  }, [role, permissions])

  return loadingRoles || loadingPermissions ? (
    <Loading />
  ) : (
    <ViewDetails data={roleDetails} />
  )
}

export default RoleDetails
