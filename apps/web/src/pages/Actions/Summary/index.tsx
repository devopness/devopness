import React, { useEffect, useMemo } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'
import path from 'path'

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
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useActionsByResource } from 'src/services/hooks/actionsByResource'
import int from 'src/utils/int'
import { Timer } from 'src/utils/ProgressViewerUtils/ProgressViewerTable/index'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type Override<T, R> = Omit<T, keyof R> & R

type ActionsTableData = Override<
  SdkModels.ActionRelation,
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
  resourceType: ResourceTypePlural
  resourceId?: string
  subResourceType?: ResourceTypePlural
  subResourceId?: string
  pipelineId?: string
}

const COLUMNS_BY_RESOURCE_ID: Column<ActionsTableData>[] = [
  { accessor: 'type_human_readable', Header: 'OPERATION' },
  { accessor: 'status', Header: 'STATUS' },
  { accessor: 'started_at', Header: 'START TIME' },
  { accessor: 'duration', Header: 'DURATION' },
  { accessor: 'logs', Header: '' },
]

const COLUMNS_BY_RESOURCE_TYPE: Column<ActionsTableData>[] = [
  {
    accessor: 'name',
    Header: 'NAME',
    Cell: ({ row }) => (
      <CellWrapper
        iconTooltip={row.original.resource.type_human_readable}
        icon={
          resourceTypeToIconMapper[
            row.original.resource.type as keyof typeof resourceTypeToIconMapper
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
        value={`${row.original.resource.type_human_readable}: ${row.original.type_human_readable}`}
      />
    ),
  },
  { accessor: 'status', Header: 'STATUS' },
  { accessor: 'started_at', Header: 'START TIME' },
  { accessor: 'duration', Header: 'DURATION' },
  { accessor: 'logs', Header: '' },
]

function ActionsSummary({
  environmentId,
  resourceType,
  resourceId,
  subResourceType,
  subResourceId,
  pipelineId,
  path: pathProp,
  navigate,
}: ActionsSummaryProps) {
  const isTargetActionsRoute = pathProp?.includes('targets') ?? false

  const currentResourceType = pipelineId
    ? 'pipelines'
    : subResourceType || resourceType
  const hasSubResource = !!subResourceType
  const isResourceType = !!resourceType && !hasSubResource
  const isSubResourceType = hasSubResource
  const currentResourceId = pipelineId
    ? pipelineId
    : (isSubResourceType && subResourceId) ||
      (isResourceType && resourceId) ||
      undefined

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: actions,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useActionsByResource(
      currentResourceType ?? 'environments',
      int(currentResourceId),
      int(environmentId),
      isTargetActionsRoute,
      currentPage ?? undefined
    )
  )

  useEffect(() => {
    setPageCount(pageCount)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pageCount,
  ])

  const handleTableColumns = () => {
    const byResourceType = {
      columns: COLUMNS_BY_RESOURCE_TYPE,
      loadingColumns: loadingTableCells.actions,
    }
    const byResourceId = {
      columns: COLUMNS_BY_RESOURCE_ID,
      loadingColumns: loadingTableCells.actions_by_resource_id,
    }

    if (isTargetActionsRoute) {
      return byResourceType
    }
    return resourceId ? byResourceId : byResourceType
  }

  const tableData = useMemo(() => {
    if (!isDefined(actions)) return []

    return actions.map((data) => {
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
        duration: Timer(data),
        logs: (
          <Button
            type="button"
            typeSize="medium"
            onClick={() => {
              if (data.id) {
                navigate && navigate(path.join('/', 'actions', String(data.id)))
              }
            }}
          >
            LOGS
          </Button>
        ),
      }

      return newData
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    actions,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={handleTableColumns().loadingColumns}
      isEmpty={!actions?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
      paginationData={{
        pageCount,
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
