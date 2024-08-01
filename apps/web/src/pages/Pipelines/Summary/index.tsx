import React from 'react'

import { useNavigate } from '@reach/router'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import usePagination from 'src/hooks/usePagination'
import { ResourceName } from 'src/pages/Resources/Summary/utils'
import { usePipelinesByResource } from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type PipelinesSummaryTableProps = Pick<
  RouteParams,
  | 'projectId'
  | 'environmentId'
  | 'resourceType'
  | 'resourceId'
  | 'subResourceType'
  | 'subResourceId'
>

function PipelinesSummaryTable({
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
}: PipelinesSummaryTableProps) {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const basePath =
    location.pathname as '/projects/:projectId/environments/:environments/:resourceType/:resourceId'

  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    pipelines,
    data: tableData,
    isLoading,
  } = usePipelinesByResource({
    resourceType: pipelineResourceType ?? '',
    resourceId: int(pipelineResourceId),
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })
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
        'pipelines',
        String(rowData.id) as ':pipelineId',
        'remove',
      ]),
      add: joinPaths([
        basePath,
        'pipelines',
        'add',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate(actionPathMapper[action], {
      state: {
        pipeline: JSON.stringify(tableData.find(({ id }) => rowData.id === id)),
      },
    })
  }

  return (
    <ResourceSummaryTable
      data={tableData.map((data) => ({
        ...data,
        projectId: undefined,
        name: ResourceName({
          name: getResourceName(data),
          resourceType: 'pipelines',
          detailsPageUrl: joinPaths([
            basePath,
            'pipelines',
            String(data.id) as ':pipelineId',
          ]),
          hideDefaultResourceIcon: true,
        }),
        operation_type: data.operation_human_readable,
        created_at: formatDateTime(data.created_at),
        updated_at: formatDateTime(data.updated_at),
      }))}
      navigateCallback={navigateCallback}
      pageCount={pipelines?.pageCount}
      isLoading={isLoading}
      pagination={pagination}
      resourceTypeHumanReadable={label.pipeline}
      schema={RESOURCE_SCHEMAS['pipelines']}
      actions={{ add: true, deploy: true, remove: true }}
    />
  )
}

export { PipelinesSummaryTable }
