import React from 'react'

import { useParams, useNavigate } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { RESOURCE_SCHEMAS } from 'src/components/ResourceSummaryTable/constants'
import type { PipelineResourceTypes } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'

function PipelinesSummaryPage() {
  const params =
    useParams<
      Omit<Parameters<typeof PipelinesSummaryTable>[0], 'showOnlyDeployAction'>
    >()

  return <PipelinesSummaryTable {...params} />
}

interface PipelinesSummaryTableProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: keyof PipelineResourceTypes
  subResourceId?: string
  subResourceType?: 'ssl-certificates'
  showOnlyDeployAction?: boolean
}

function PipelinesSummaryTable({
  projectId,
  environmentId,
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
  showOnlyDeployAction = false,
}: PipelinesSummaryTableProps) {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const hasSubResource = !!subResourceType
  const basePath = hasSubResource
    ? path.join(
        '/',
        'projects',
        projectId,
        'environments',
        environmentId,
        resourceType,
        resourceId
      )
    : path.join('/', 'projects', projectId, 'environments', environmentId)
  const pipelinesResourceDetailsPath =
    pipelineResourceType === 'ssl-certificates'
      ? path.join(basePath, 'ssl-certificates', pipelineResourceId)
      : path.join(basePath, pipelineResourceType, pipelineResourceId)

  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    pipelines,
    data: tableData,
    isLoading,
  } = usePipelinesByResource(
    pipelineResourceType,
    parseInt(pipelineResourceId),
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
      details: path.join(
        pipelinesResourceDetailsPath,
        'pipelines',
        String(rowData.id)
      ),
      deploy: path.join(pipelinesResourceDetailsPath, 'run-pipeline'),
      remove: path.join(
        pipelinesResourceDetailsPath,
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
      basePath={pipelinesResourceDetailsPath}
      navigateCallback={navigateCallback}
      pageCount={pipelines?.pageCount}
      isLoading={isLoading}
      pagination={pagination}
      schema={
        showOnlyDeployAction
          ? {
              ...RESOURCE_SCHEMAS,
              actions: { manage: true, deploy: true, remove: true },
            }
          : undefined
      }
    />
  )
}

export { PipelinesSummaryTable, PipelinesSummaryPage }
