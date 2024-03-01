import React from 'react'

import { useNavigate } from '@reach/router'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { RESOURCE_SCHEMAS } from 'src/components/ResourceSummaryTable/constants'
import type { RouteParams } from 'src/constants/routes'
import usePagination from 'src/hooks/usePagination'
import { usePipelinesByResource } from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type PipelinesSummaryTableProps = Pick<
  RouteParams,
  | 'projectId'
  | 'environmentId'
  | 'resourceType'
  | 'resourceId'
  | 'subResourceType'
  | 'subResourceId'
> & {
  showOnlyDeployAction?: boolean
}

function PipelinesSummaryTable({
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
  showOnlyDeployAction = false,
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
      manage: joinPaths([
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
      resourceType="pipeline"
      data={tableData ?? []}
      basePath={joinPaths([
        basePath,
        showOnlyDeployAction ? 'pipelines' : '/',
      ])}
      navigateCallback={navigateCallback}
      pageCount={pipelines?.pageCount}
      isLoading={isLoading}
      pagination={pagination}
      schema={
        showOnlyDeployAction
          ? {
              ...RESOURCE_SCHEMAS['pipeline'],
              actions: { manage: true, deploy: true, remove: true },
            }
          : undefined
      }
    />
  )
}

export { PipelinesSummaryTable }
