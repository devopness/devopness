import React, { Fragment, useEffect, useState } from 'react'
import { Column } from 'react-table'

import path from 'path'

import { ActionsContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { PipelineResourceTypes } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import {
  useNotificationWithEffect,
  useNotifications,
} from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'
import { formatDateTime } from 'src/utils/timeFormatters'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface PipelineData {
  actions?: any
  id: string
  name: string
  resource_type: string
  operation_human_readable: string
  created_at?: string
  updated_at?: string | JSX.Element
}

interface PipelinesSummaryProps {
  projectId: string
  environmentId: string
  resourceId: string
  resourceType: keyof PipelineResourceTypes
}

const PipelinesSummary = ({
  projectId,
  environmentId,
  resourceId,
  resourceType,
}: PipelinesSummaryProps) => {
  const [tableData, setTableData] = useState<PipelineData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const [notification, setNotification] = useState<string | null>(null)

  const {
    data: pipelines,
    isLoading,
    addPipelineAction,
  } = usePipelinesByResource(resourceType, parseInt(resourceId), currentPage)
  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )

  const { navigate } = useLocation()

  const columns = (): Column<PipelineData>[] => [
    { accessor: 'name', Header: 'NAME' },
    { accessor: 'operation_human_readable', Header: 'OPERATION TYPE' },
    { accessor: 'updated_at', Header: 'UPDATED AT' },
    {
      accessor: 'actions',
      Header: '',
      Cell: ({ row }) => {
        return (
          <ActionsContainer key={row.id}>
            <Button
              type="button"
              typeSize="medium"
              color={getColor('primary')}
              buttonType={ButtonType.OutlinedSecondary}
              onClick={() => {
                navigate(
                  path.join(
                    '/projects',
                    String(projectId),
                    'environments',
                    String(environmentId),
                    String(resourceType),
                    String(resourceId),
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
                addPipelineAction(parseInt(row.original.id), {})
              }}
            >
              RUN PIPELINE
            </Button>
          </ActionsContainer>
        )
      },
    },
  ]

  useEffect(() => {
    setPageCount(pipelines?.pageCount)
  }, [pipelines?.pageCount, setPageCount])

  const handleTableData = (pipelines: PipelineData[]) => {
    const tableListData = pipelines.map((data) => {
      const getUpdateDate = () => {
        const updatedAtTooltip = formatDateTime(String(data.updated_at))
        return (
          <Tooltip title={updatedAtTooltip} enableOnlyWithEllipsisPoints>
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
    if (Array.isArray(pipelines?.data)) {
      handleTableData(pipelines?.data)
    }
  }, [pipelines])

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
    </Fragment>
  )
}

export default PipelinesSummary
