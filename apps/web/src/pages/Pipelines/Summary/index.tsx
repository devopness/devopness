import React from 'react'

import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { RESOURCE_SCHEMAS } from 'src/components/ResourceSummaryTable/constants'
import usePagination from 'src/hooks/usePagination'
import type { Params as RouteParams } from 'src/redux/routes/reducer'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'

function PipelinesSummaryPage() {
  const params =
    useParams<
      Omit<React.ComponentPropsWithoutRef<typeof PipelinesSummaryTable>, 'showOnlyDeployAction'>
    >()

  return <PipelinesSummaryTable {...params} />
}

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
  const basePath = location.pathname
  const navigationRootPath = basePath.includes('pipelines')
    ? path.join(basePath, '..')
    : basePath

  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    pipelines,
    data: tableData,
    isLoading,
  } = usePipelinesByResource(
    pipelineResourceType ?? '',
    int(pipelineResourceId),
    currentPage,
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )
  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    const action_path_mapper: Record<typeof action, string> = {
      details: path.join(navigationRootPath, 'pipelines', String(rowData.id)),
      deploy: path.join(navigationRootPath, 'run-pipeline'),
      remove: path.join(
        navigationRootPath,
        'pipelines',
        String(rowData.id),
        'remove'
      ),
      manage: path.join(location.pathname, 'pipelines', 'add'),
    }
    navigate(action_path_mapper[action], {
      state: {
        pipeline: JSON.stringify(rowData),
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType="pipeline"
      data={tableData ?? []}
      basePath={path.join(
        basePath,
        showOnlyDeployAction ? 'pipelines' : '',
      )}
      navigateCallback={navigateCallback}
      pageCount={pipelines?.pageCount}
      isLoading={isLoading}
      pagination={pagination}
      schema={
        showOnlyDeployAction
          ? {
              ...RESOURCE_SCHEMAS["pipeline"],
              actions: { manage: true, deploy: true, remove: true },
            }
          : undefined
      }
    />
  )
}

export { PipelinesSummaryPage, PipelinesSummaryTable }
