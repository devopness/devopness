import React, { Fragment, useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import type { PipelineOptionData } from '../Run'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import type { PipelineResourceTypes } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import { useNotificationWithEffect } from 'src/hooks/notification'
import usePagination from 'src/hooks/usePagination'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { formatDateTime } from 'src/utils/timeFormatters'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type PipelineData = Pick<
  SdkModels.PipelineRelation,
  | 'id'
  | 'name'
  | 'resource_type'
  | 'operation'
  | 'operation_human_readable'
  | 'created_at'
> & {
  actions?: any
  updated_at?: string | JSX.Element
}

interface PipelinesSummaryProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: keyof PipelineResourceTypes
  subResourceId?: string
  subResourceType?: 'ssl-certificates'
  navigate: NavigateFn
}

function PipelinesSummary({
  projectId,
  environmentId,
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
  navigate,
}: PipelinesSummaryProps) {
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
      ? path.join(
          basePath,
          'applications',
          resourceId,
          'ssl-certificates',
          pipelineResourceId
        )
      : path.join(basePath, pipelineResourceType, pipelineResourceId)
  const [
    tableData,
    setTableData,
  ] = useState<PipelineData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const [
    notification,
    setNotification,
  ] = useState<string | null>(null)

  const { pipelines, isLoading } = usePipelinesByResource(
    pipelineResourceType,
    parseInt(pipelineResourceId),
    currentPage
  )
  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )

  const columns = (): Column<PipelineData>[] => [
    { accessor: 'name', Header: 'NAME' },
    { accessor: 'operation_human_readable', Header: 'OPERATION TYPE' },
    { accessor: 'updated_at', Header: 'UPDATED AT' },
    {
      accessor: 'actions',
      Header: '',
      Cell: ({ row }) => (
        <ActionsContainer key={row.id}>
          <Button
            type="button"
            typeSize="medium"
            color={getColor('primary')}
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => {
              navigate(
                path.join(
                  pipelinesResourceDetailsPath,
                  'pipelines',
                  String(row.original.id)
                )
              )
            }}
          >
            Details
          </Button>
          <Button
            type="button"
            typeSize="medium"
            onClick={() => {
              const pipeline: PipelineOptionData = {
                id: row.original.id,
                operation_human_readable: row.original.operation_human_readable,
                operation: row.original.operation,
                name: row.original.name,
              }
              navigate(
                path.join(pipelinesResourceDetailsPath, 'run-pipeline'),
                {
                  state: {
                    pipeline: JSON.stringify(pipeline),
                  },
                }
              )
            }}
          >
            DEPLOY
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    setPageCount(pipelines?.pageCount ?? 1)
  }, [
    pipelines?.pageCount,
    setPageCount,
  ])

  const handleTableData = (pipelines: SdkModels.PipelineRelation[]) => {
    const tableListData = pipelines.map((data) => {
      const getUpdateDate = () => {
        const updatedAtTooltip = formatDateTime(String(data.updated_at))
        return (
          <Tooltip
            title={updatedAtTooltip}
            enableOnlyWithEllipsisPoints
          >
            {updatedAtTooltip}
          </Tooltip>
        )
      }
      const newData = {
        ...data,
        updated_at: getUpdateDate(),
        name: data.name,
      }

      return newData
    })

    setTableData(tableListData)
  }

  useEffect(() => {
    if (pipelines && Array.isArray(pipelines?.data)) {
      handleTableData(pipelines?.data)
    }
  }, [
    pipelines,
  ])

  return (
    <Fragment>
      <TableWrapper
        isLoading={isLoading}
        loadingTableCells={loadingTableCells.pipelines}
        isEmpty={!pipelines?.data?.length}
        emptyData={{
          image: EMPTY_APPLICATIONS,
        }}
        paginationData={{
          pageCount: pipelines?.pageCount ?? 1,
          paginationProps: pagination,
        }}
      >
        <Table<PipelineData>
          data={tableData}
          columns={columns()}
          hoverColor={getColor('lightApplications')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default PipelinesSummary
