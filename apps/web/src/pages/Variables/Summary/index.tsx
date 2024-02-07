import React, { useMemo } from 'react'

import { Redirect, useNavigate, useParams } from '@reach/router'
import path from 'path'

import type { VariablePageBaseParams } from '../types'
import { Alert } from 'src/components/Forms'
import {
  ResourceSummaryTable,
} from 'src/components/ResourceSummaryTable'
import {
  RESOURCE_SCHEMAS
} from 'src/components/ResourceSummaryTable/constants'
import { ResourceTypeInAppToResourceTypeInApiMapper } from 'src/constants/resourceTypes'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import type { ConfigFilesPageBaseParams } from 'src/pages/ConfigurationFiles/types'
import { SUPPORTED_RESOURCE_TYPES } from 'src/pages/Variables/utils'
import { useVariables } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

type VariablesSummaryPageParams = VariablePageBaseParams

function VariablesSummaryPage() {
  const params = useParams<VariablesSummaryPageParams>()

  return <VariablesSummaryTable {...params} />
}

type VariablesSummaryTableProps = Omit<
  ConfigFilesPageBaseParams,
  'resourceType'
> & {
  resourceType: `${NonNullable<
    Parameters<typeof useVariables>[0]
  >['resourceType']}s`
  type?: 'file' | 'variable'
  showManageButton?: boolean
}

function VariablesSummaryTable({
  resourceType,
  resourceId,
  type = 'variable',
  showManageButton = false,
}: VariablesSummaryTableProps) {
  const navigate = useNavigate()
  const resourceDetailsPath = path.join(location.pathname, '..')
  const resourceTypeAPI =
    ResourceTypeInAppToResourceTypeInApiMapper[resourceType]

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data,
    pageCount,
    isLoading: isLoadingVariableList,
  } = useBreadcrumbState(
    useVariables(
      {
        resourceType: resourceTypeAPI,
        resourceId: int(resourceId),
        currentPage,
      },
      true,
      {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      }
    )
  )
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  const tableData = useMemo(() => {
    if (!isDefined(data)) return []

    // TODO: Remove this filter when the Devopness API only returns variables in `GET /variables` (https://devopness.atlassian.net/browse/DVN-12353)
    return data.filter((variable) => variable.type === type)
  }, [
    data,
    type,
  ])

  if (!SUPPORTED_RESOURCE_TYPES.includes(resourceTypeAPI)) {
    return (
      <Alert
        alertDescription={`Resource does not support ${type}s`}
        type="error"
      />
    )
  }

  if (
    !isLoadingUserPermissions &&
    !isUserAllowedTo(`${resourceTypeAPI}:read`)
  ) {
    return (
      <Redirect
        noThrow
        replace
        to={resourceDetailsPath}
      />
    )
  }
  const basePath = location.pathname
  const baseDetailsPath = path.join(
    basePath,
    basePath.endsWith(`${type}s`) ? '..' : ''
  )
  const navigateCallback: Parameters<
  typeof ResourceSummaryTable
>[0]['navigateCallback'] = (action, rowData) => {
    const action_path_mapper: Record<typeof action, string> = {
      details: path.join(baseDetailsPath, `${type}s`, String(rowData.id)),
      deploy: path.join(baseDetailsPath, 'run-pipeline'),
      remove: path.join(
        baseDetailsPath,
        `${type}s`,
        String(rowData.id),
        'remove'
      ),
      manage: path.join(baseDetailsPath, `${type}s`, 'add'),
    }
    navigate(action_path_mapper[action], {
      state: {
        [type]: JSON.stringify(rowData),
      },
    })
  }
  return (
    <ResourceSummaryTable
      resourceType={type}
      data={tableData ?? []}
      basePath={baseDetailsPath}
      navigateCallback={navigateCallback}
      pageCount={pageCount}
      isLoading={isLoadingVariableList || isLoadingUserPermissions}
      pagination={pagination}
      schema={
        showManageButton
          ? {
              ...RESOURCE_SCHEMAS[type],
              actions: {
                details: false,
                manage: true,
                deploy: true,
                remove: true,
              },
            }
          : undefined
      }
      columnSort={
        !showManageButton
          ? [
              'target',
              'key',
              'value',
              'created_at',
              'actions',
            ]
          : undefined
      }
    />
  )
}

export { VariablesSummaryPage, VariablesSummaryTable }
