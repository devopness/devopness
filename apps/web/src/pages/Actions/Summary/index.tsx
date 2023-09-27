import React, { useEffect, useMemo, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button from 'src/components/Button'
import Status from 'src/components/Status'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import {
  resourceTypeToIconMapper,
  resourceTypeToIconColorMapper,
} from 'src/constants/resourceTypes'
import type { ActionResourceTypes } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useActionsByResource from 'src/services/hooks/actionsByResource'
import int from 'src/utils/int'
import { counterComponent } from 'src/utils/ProgressViewerUtils/ProgressViewerTable/index'
import { formatDateTime } from 'src/utils/timeFormatters'
const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type Modify<T, R> = Omit<T, keyof R> & R

type ActionsTableData = Modify<
  SdkModels.Action,
  {
    name: string
    status: JSX.Element | string
    started_at: JSX.Element
    duration: JSX.Element
    logs: JSX.Element
  }
>

interface ActionsSummaryProps extends RouteComponentProps {
  environmentId: string
  resourceType: keyof ActionResourceTypes
  resourceId?: string
  subResourceType?: keyof ActionResourceTypes
  subResourceId?: string
  pipelineId?: string
}
function ActionsSummary({
  environmentId,
  resourceType,
  resourceId,
  subResourceType,
  subResourceId,
  pipelineId,
  path,
}: ActionsSummaryProps) {
  const isToGetByTarget = path?.includes('targets') ?? false
  const currentResourceType = pipelineId
    ? 'pipelines'
    : subResourceType || resourceType
  const hasSubResource = !!subResourceType
  const currentIsResourceType = !!resourceType && !hasSubResource
  const currentIsSubResourceType = hasSubResource
  const currentResourceId = pipelineId
    ? pipelineId
    : (currentIsSubResourceType && subResourceId) ||
      (currentIsResourceType && resourceId) ||
      undefined
  const [
    tableData,
    setTableData,
  ] = useState<ActionsTableData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const { navigate } = useLocation()
  const { actions, isLoading } = useBreadcrumbState(
    useActionsByResource(
      currentResourceType,
      int(currentResourceId) ?? null,
      parseInt(environmentId),
      isToGetByTarget,
      currentPage
    )
  )
  useEffect(() => {
    setPageCount(actions?.pageCount)
  }, [
    actions?.pageCount,
  ])

  const columnsByResourceType = useMemo<Column<ActionsTableData>[]>(
    () => [
      {
        accessor: 'name',
        Header: 'NAME',
        Cell: ({ row }) => (
          <CellWrapper
            icon={
              resourceTypeToIconMapper[
                row.original.resource
                  .type as keyof typeof resourceTypeToIconMapper
              ]
            }
            iconBackgroundColor={getColor(
              resourceTypeToIconColorMapper[
                row.original.resource
                  .type as keyof typeof resourceTypeToIconColorMapper
              ]
            )}
            value={row.original.name}
          />
        ),
      },
      {
        accessor: 'type_human_readable',
        Header: 'OPERATION',
        Cell: ({ row }) => (
          <CellWrapper
            value={`${row.original.resource.type_human_readable}:${row.original.type_human_readable}`}
          />
        ),
      },
      { accessor: 'status', Header: 'STATUS' },
      { accessor: 'started_at', Header: 'START TIME' },
      { accessor: 'duration', Header: 'DURATION' },
      { accessor: 'logs', Header: '' },
    ],
    [
      actions?.data,
    ]
  )
  const columnsByResourceId = useMemo<Column<ActionsTableData>[]>(
    () => [
      { accessor: 'type_human_readable', Header: 'OPERATION' },
      { accessor: 'status', Header: 'STATUS' },
      { accessor: 'started_at', Header: 'START TIME' },
      { accessor: 'duration', Header: 'DURATION' },
      { accessor: 'logs', Header: '' },
    ],
    [
      actions?.data,
    ]
  )

  const handleTableColumns = () => {
    const byResourceType = {
      columns: columnsByResourceType,
      loadingColumns: loadingTableCells.actions,
    }
    const byResourceId = {
      columns: columnsByResourceId,
      loadingColumns: loadingTableCells.actions_by_resource_id,
    }

    if (isToGetByTarget) {
      return byResourceType
    }
    return resourceId ? byResourceId : byResourceType
  }

  const handleTableData = (actions: SdkModels.Action[]) => {
    const tableListData = actions.map((data) => {
      const getStartDate = () => {
        const createAtTooltip = formatDateTime(data.started_at)
        return (
          <Tooltip
            title={createAtTooltip}
            enableOnlyWithEllipsisPoints
          >
            {createAtTooltip}
          </Tooltip>
        )
      }
      const name = data.resource?.data?.name

      const newData = {
        ...data,
        status: data.status ? (
          <Status
            status={data.status}
            statusHumanReadable={data.status_human_readable}
          />
        ) : (
          '—'
        ),
        started_at: getStartDate(),
        name: name || `${data.resource.type_human_readable} removed`,
        duration: counterComponent(data),
        logs: (
          <Button
            type="button"
            typeSize="medium"
            onClick={() => {
              if (data.id) {
                navigate(`/actions/${data.id}/`)
              }
            }}
          >
            LOGS
          </Button>
        ),
      }

      return newData
    })

    setTableData(tableListData)
  }

  useEffect(() => {
    if (Array.isArray(actions?.data)) {
      handleTableData(actions?.data)
    }
  }, [
    actions,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={handleTableColumns().loadingColumns}
      isEmpty={!actions?.data?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
      paginationData={{
        pageCount: actions?.pageCount,
        paginationProps: pagination,
      }}
    >
      <Table<ActionsTableData>
        data={tableData}
        columns={handleTableColumns().columns}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export { ActionsSummary }
