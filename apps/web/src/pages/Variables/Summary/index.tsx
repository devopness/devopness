import React, { useMemo } from 'react'

import { useNavigate } from '@reach/router'

import { Alert } from 'src/components/Forms'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { RESOURCE_SCHEMAS } from 'src/components/ResourceSummaryTable/constants'
import { resourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { SUPPORTED_RESOURCE_TYPES as VARIABLE_RESOURCE_TYPES } from 'src/pages/Variables/utils'
import { useVariables } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

type VariablesSummaryTableProps = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceType' | 'resourceId'
> & {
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
  const resourceTypeAPI = isDefined(resourceType)
    ? resourceTypePluralToSingular[
        resourceType as keyof typeof resourceTypePluralToSingular
      ]
    : undefined
  const basePath =
    location.pathname as '/projects/:projectId/environments/:environments/:resourceType/:resourceId'

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data,
    pageCount,
    isLoading: isLoadingVariableList,
  } = useBreadcrumbState(
    useVariables({
      resourceType: VARIABLE_RESOURCE_TYPES.includes(resourceTypeAPI)
        ? resourceTypeAPI
        : undefined,
      resourceId: int(resourceId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
  )

  const tableData = useMemo(() => {
    if (!isDefined(data)) return []

    // TODO: Remove this filter when the Devopness API only returns variables in `GET /variables` (https://devopness.atlassian.net/browse/DVN-12353)
    return data.filter((variable) => type.startsWith(variable.type))
  }, [
    data,
    type,
  ])

  if (!VARIABLE_RESOURCE_TYPES.includes(resourceTypeAPI)) {
    return (
      <Alert
        alertDescription={`Resource does not support ${type}s`}
        type="error"
      />
    )
  }

  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    const actionPathMapper = {
      deploy: joinPaths([
        basePath,
        'run-pipeline',
      ]),
      remove: joinPaths([
        basePath,
        `${type}s`,
        String(rowData.id) as
          | ':variableId'
          | ':configFileId',
        'remove',
      ]),
      manage: joinPaths([
        basePath,
        `${type}s`,
        'add',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate(actionPathMapper[action], {
      state: {
        [type]: JSON.stringify(rowData),
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType={type}
      data={tableData ?? []}
      basePath={joinPaths([
        basePath,
        showManageButton ? `${type}s` : '/',
      ])}
      navigateCallback={navigateCallback}
      pageCount={pageCount}
      isLoading={isLoadingVariableList}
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

export { VariablesSummaryTable }
