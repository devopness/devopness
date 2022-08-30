import React, { Fragment, useEffect, useState } from 'react'
import { Cell, Column } from 'react-table'

import moment from 'moment'

import { ActionsContainer } from './styled'
import DeleteDialog from 'src/app/components/core/DeleteDialog'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Alert } from 'src/components/Forms'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { PipelineResourceTypes } from 'src/constants/pipelinesResourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotificationWithEffect } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import usePipelinesByResource from 'src/services/hooks/pipelinesByResource'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')
const DELETE_CONFIG_FILE_SUCCESS = 'Pipeline removed.'

interface PipelineData {
  actions?: any
  id: string
  name: string
  resource_type: string
  created_at?: string
  updated_at?: string | JSX.Element
}

interface PipelinesSummaryProps {
  projectId: string
  environmentId: string
  resourceId: string
  resource: keyof PipelineResourceTypes
}

interface DeletePipeline {
  id: number
  name: string
  created_at: string
  updated_at: string
}

const PipelinesSummary = ({
  projectId,
  environmentId,
  resourceId,
  resource,
}: PipelinesSummaryProps) => {
  const [deleteItemData, setDeleteItemData] = useState<DeletePipeline | null>(
    null
  )
  const [apiError, setApiError] = useState<null | { apiMessage: string }>(null)
  const [tableData, setTableData] = useState<PipelineData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const [notification, setNotification] = useState<string | null>(null)

  const {
    data: pipelines,
    isLoading,
    mutate,
    remove,
  } = useBreadcrumbState(
    usePipelinesByResource(resource, parseInt(resourceId), currentPage)
  )

  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )

  const { navigate } = useLocation()

  const columns = (): Column<PipelineData>[] => [
    { accessor: 'name', Header: 'NAME' },
    { accessor: 'resource_type', Header: 'RESOURCE TYPE' },
    { accessor: 'updated_at', Header: 'UPDATED AT' },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<PipelineData>) => {
        return (
          <ActionsContainer key={data.row.id}>
            <Button
              type="button"
              typeSize="medium"
              color={getColor('gray50')}
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => {
                navigate(
                  `/projects/${projectId}/environments/${environmentId}/${resource}/${resourceId}/pipelines/${data.row.original.id}/steps/`
                )
              }}
            >
              STEPS
            </Button>
            <Button
              type="button"
              typeSize="medium"
              color={getColor('gray50')}
              icon="edit"
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => {
                navigate(
                  `/projects/${projectId}/environments/${environmentId}/${resource}/${resourceId}/pipelines/${data.row.original.id}/edit/`
                )
              }}
            >
              EDIT
            </Button>
            <Button
              type="button"
              typeSize="medium"
              color={getColor('gray50')}
              icon="delete"
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => {
                handleDeleteDialog(data.row.original)
              }}
            >
              REMOVE
            </Button>
          </ActionsContainer>
        )
      },
    },
  ]

  useEffect(() => {
    setPageCount(pipelines?.pageCount)
  }, [pipelines?.pageCount, setPageCount])

  const handleDeleteDialog = (pipelineData: Record<string, any>): void => {
    const deleteItem = {
      id: pipelineData.id,
      name: pipelineData.name,
      created_at: pipelineData.created_at,
      updated_at: pipelineData.updated_at,
    }

    setDeleteItemData(deleteItem)
  }

  const handleDeletePipeline = async (): Promise<void> => {
    if (deleteItemData) {
      setDeleteItemData(null)
      await remove(
        deleteItemData.id,
        () => {
          mutate()
          setNotification(DELETE_CONFIG_FILE_SUCCESS)
        },
        (error: any) => setApiError({ apiMessage: error.message })
      )
    }
  }

  const handleTableData = (pipelines: PipelineData[]) => {
    const handleFormatData = (date: string) =>
      moment(date).format('DD MMM YYYY, HH:mm a')

    const tableListData = pipelines.map((data) => {
      const getUpdateDate = () => {
        const updatedAtTooltip = data.updated_at
          ? handleFormatData(String(data.updated_at))
          : '—'
        return (
          <Tooltip title={updatedAtTooltip} enableOnlyWithEllipsisPoints>
            {updatedAtTooltip}
          </Tooltip>
        )
      }
      const newData = {
        ...data,
        updated_at: getUpdateDate(),
        name: data.name || `${data.name} removed`,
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
      {apiError && (
        <Alert type="error" alertDescription={apiError.apiMessage} />
      )}

      <DeleteDialog
        label="You are about to delete this pipeline"
        handleClose={() => setDeleteItemData(null)}
        isOpen={!!deleteItemData}
        onDelete={handleDeletePipeline}
        item={deleteItemData}
      />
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
