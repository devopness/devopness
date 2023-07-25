import React, { useState, useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { Text } from '../../../components/Forms'
import type { listPermissionsProps } from '../New/PermissionsStep'
import { useStaticData } from 'src/app/redux/static-data'
import TableWrapper from 'src/common/TableWrapper'
import Loading from 'src/components/Forms/Loading'
import { getImageAssetURLFor } from 'src/helpers/assets'
import PermissionsCheckboxUtils from 'src/utils/PermissionsCheckboxUtils'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface PermissionsStepProps {
  defaultPermissions: string[]
}

const PermissionsStep = ({ defaultPermissions }: PermissionsStepProps) => {
  const [
    tableData,
    setTableData,
  ] = useState<Array<listPermissionsProps[]>>([])

  const {
    staticData: { permissions, loading },
    fetchPermissions,
  } = useStaticData()

  const mountTableData = (permissionsList: SdkModels.PermissionRelation[]) => {
    const permissionOptions: Array<listPermissionsProps[]> =
      permissionsList.map((permission) => {
        return permission.permissions.map((permissionItem) => {
          return {
            name: permissionItem.human_readable,
            resource_type: permission.resource_type,
            value: `${permission.resource_type}:${permissionItem.name}`,
            isChecked: defaultPermissions.includes(
              `${permission.resource_type}:${permissionItem.name}`
            ),
          }
        })
      })

    return permissionOptions
  }

  useEffect(() => {
    fetchPermissions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (permissions) {
      const permissionsOptions = mountTableData(permissions)
      setTableData(permissionsOptions)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    permissions,
  ])

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <>
          <Text
            title="Access permissions for members of this role"
            subTitle={`
        Check which operations will be allowed on each resource in an environment.
        `}
          />

          <TableWrapper
            isEmpty={!tableData?.length}
            emptyData={{
              image: EMPTY_SERVERS,
              message: 'No data to display.',
              smallContainer: true,
            }}
          >
            {tableData.map((permissionTable, index) => (
              <PermissionsCheckboxUtils
                key={index}
                data={permissionTable}
                checkDefaults
              />
            ))}
          </TableWrapper>
        </>
      )}
    </>
  )
}

export default PermissionsStep
