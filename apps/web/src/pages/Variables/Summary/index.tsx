import React, { useMemo } from 'react'

import { useNavigate } from '@reach/router'

import { Alert } from 'src/components/Forms'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import {
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { ResourceName } from 'src/pages/Resources/Summary/utils'
import { SUPPORTED_RESOURCE_TYPES as VARIABLE_RESOURCE_TYPES } from 'src/pages/Variables/utils'
import { useVariables } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type VariablesSummaryTableProps = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceType' | 'resourceId'
> & {
  type?: 'files' | 'variables'
}

function VariablesSummaryTable({
  resourceType: resourceTypePlural,
  resourceId,
  type = 'variables',
}: VariablesSummaryTableProps) {
  const navigate = useNavigate()
  const basePath =
    location.pathname as '/projects/:projectId/environments/:environments/:resourceType/:resourceId'

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data,
    pageCount,
    isLoading: isLoadingVariableList,
  } = useBreadcrumbState(
    useVariables({
      resourceType: resourceTypePlural,
      resourceId: int(resourceId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
  )

  const tableData = useMemo(
    () =>
      // TODO: Remove this filter when the Devopness API only returns variables in `GET /variables` (https://devopness.atlassian.net/browse/DVN-12353)
      data.filter((variable) => type.startsWith(variable.type)),
    [
      data,
      type,
    ]
  )

  const resourceType = isResourceTypePlural(resourceTypePlural)
    ? formatResourceTypePluralToSingular(resourceTypePlural)
    : undefined
  if (!VARIABLE_RESOURCE_TYPES.includes(resourceType)) {
    return (
      <Alert
        alertDescription={`Resource does not support ${type}`}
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
        type,
        String(rowData.id) as
          | ':variableId'
          | ':configFileId',
        'remove',
      ]),
      add: joinPaths([
        basePath,
        type,
        'add',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate(actionPathMapper[action], {
      state: {
        [formatResourceTypePluralToSingular(type)]: JSON.stringify(
          tableData.find(({ id }) => rowData.id === id)
        ),
      },
    })
  }

  return (
    <ResourceSummaryTable
      data={tableData
        .map((data) => ({
          ...data,
          projectId: undefined,
          key: ResourceName({
            name: getResourceName(data),
            resourceType: 'variables',
            detailsPageUrl: joinPaths([
              basePath,
              type,
              String(data.id) as
                | ':variableId'
                | ':configFileId',
            ]),
            hideDefaultResourceIcon: true,
          }),
          created_at: formatDateTime(data.created_at),
          updated_at: formatDateTime(data.updated_at),
        }))
        // Copy column "key" to "name"
        .map((data) => ({ ...data, name: data.key }))}
      navigateCallback={navigateCallback}
      pageCount={pageCount}
      isLoading={isLoadingVariableList}
      pagination={pagination}
      resourceTypeHumanReadable={
        resourceTypeHumanReadable[formatTextToSingular(type)]
      }
      schema={RESOURCE_SCHEMAS[type]}
      actions={{ add: true, deploy: true, remove: true }}
    />
  )
}

export { VariablesSummaryTable }
