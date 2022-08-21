import loadingTableCells from 'src/assets/static/loadingTableCells'
import moment from 'moment'
import React, { useEffect, useMemo, useState } from 'react'
import Table from 'src/components/Table'
import TableWrapper from 'src/common/TableWrapper'
import Tooltip from 'src/components/Tooltip'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import { Column } from 'react-table'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { PipelineResourceTypes } from 'src/constants/pipelinesResourceTypes'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface PipelineData {
  id: string
  name: string
  resource_type: string
  created_at?: string
  updated_at?: string | JSX.Element
}

interface PipelinesSummaryProps {
  resourceId: string
  resource: keyof PipelineResourceTypes
}

const columns = (): Column<PipelineData>[] => [
  { accessor: 'name', Header: 'NAME' },
  { accessor: 'resource_type', Header: 'RESOURCE TYPE' },
  { accessor: 'updated_at', Header: 'UPDATED AT' },
]

const PipelinesSummary = ({ resourceId, resource }: PipelinesSummaryProps) => {
  const [tableData, setTableData] = useState<PipelineData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const { pipelines, isLoading } = useBreadcrumbState(
    usePipelinesByResource(resource, parseInt(resourceId), currentPage)
  )
  useEffect(() => {
    setPageCount(pipelines?.pageCount)
  }, [pipelines?.pageCount])

  const handleTableData = (pipelines: PipelineData[]) => {
    const handleFormatData = (date: string) => moment(date).format('DD MMM YYYY, HH:mm a')

    const tableListData = pipelines.map((data) => {
      const getUpdateDate = () => {
        const updatedAtTooltip = data.updated_at ? handleFormatData(String(data.updated_at)) : '—'
        return (
          <Tooltip title={updatedAtTooltip} enableOnlyWithEllipsisPoints >
            {updatedAtTooltip}
          </Tooltip>
        )
      }
      const newData = {
        ...data,
        updated_at: getUpdateDate(),
        name: data.name || `${data.name} removed`
      }

      return newData
    })

    setTableData(tableListData)
  }

  useEffect(() => {
    if (Array.isArray(pipelines?.data)) {
      handleTableData(pipelines?.data)
    }
  }, [pipelines])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.pipelines}
      isEmpty={!pipelines?.data?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
      paginationData={{
        pageCount: pipelines?.pageCount,
        paginationProps: pagination,
      }}
    >
      <Table<PipelineData>
        data={tableData}
        columns={columns()}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default PipelinesSummary
