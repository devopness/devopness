import React, { useMemo } from 'react'

import type { useStaticPermissions } from '@hooks/static'

import type { listPermissionsProps } from './PermissionsCheckboxUtils'
import { PermissionsCheckboxUtils } from './PermissionsCheckboxUtils'
import TableWrapper from 'src/common/TableWrapper'
import { Text } from 'src/components/Forms'
import type { ResourceType } from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type useRole from 'src/services/hooks/role'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

type PermissionsStepFormData = Record<
  ResourceType,
  {
    resource_type_human_readable: string
    permissions: listPermissionsProps['value'][]
  }
>

type PermissionsStepProps = {
  role: ReturnType<typeof useRole>['data']
  staticPermissions: ReturnType<typeof useStaticPermissions>['data']
}

function PermissionsStep({ role, staticPermissions }: PermissionsStepProps) {
  const tableData = useMemo(
    () =>
      staticPermissions.map(
        ({
          permissions,
          resource_type,
          human_readable: resource_type_human_readable,
        }) =>
          permissions.map((permission) => ({
            name: permission.human_readable,
            resource_type: resource_type,
            value: {
              resource_type: resource_type,
              resource_type_human_readable,
              operation: permission.name,
              operation_human_readable: permission.human_readable,
              permission: `${resource_type}:${permission.name}`,
            } as listPermissionsProps['value'],
            isChecked: role?.permissions.includes(
              `${resource_type}:${permission.name}`
            ),
          }))
      ),
    [
      staticPermissions,
      role,
    ]
  )

  return (
    <>
      <Text
        title={`Access permissions for ${label.members} of this ${label.role}`}
        subTitle={`
          Check which operations will be allowed on each resource in an ${label.environment}.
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
  )
}

export type { PermissionsStepFormData }
export { PermissionsStep }
