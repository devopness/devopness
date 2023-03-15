import React, { useEffect, useMemo, useState } from 'react'
import { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button from 'src/components/Button'
import Status from 'src/components/Status'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { ActionResourceTypes } from 'src/constants/actionsResourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useActionsByResource from 'src/services/hooks/actionsByResource'
import { counterComponent } from 'src/utils/ProgressViewerUtils/ProgressViewerTable/index'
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

interface ApplicationSummaryProps {
  environmentId: string
  resource: keyof ActionResourceTypes
}
const ApplicationSummary = ({
  environmentId,
  resource,
}: ApplicationSummaryProps) => {
  const [tableData, setTableData] = useState<ActionsTableData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const { navigate } = useLocation()
  const { actions, isLoading } = useBreadcrumbState(
    useActionsByResource(resource, parseInt(environmentId), currentPage)
  )
  useEffect(() => {
    setPageCount(actions?.pageCount)
  }, [actions?.pageCount])
  const columns = useMemo<Column<ActionsTableData>[]>(
    () => [
      { accessor: 'name', Header: 'NAME' },
      { accessor: 'type_human_readable', Header: 'ACTION TYPE' },
      { accessor: 'status', Header: 'STATUS' },
      { accessor: 'started_at', Header: 'START TIME' },
      { accessor: 'duration', Header: 'DURATION' },
      { accessor: 'logs', Header: '' },
    ],
    [actions?.data]
  )

  const handleTableData = (actions: SdkModels.Action[]) => {
    const handleFormatData = (date: string) =>
      moment(date).format('DD MMM YYYY, HH:mm a')

    const tableListData = actions.map((data) => {
      const getStartDate = () => {
        const createAtTooltip = data.started_at
          ? handleFormatData(data.started_at)
          : '—'
        return (
          <Tooltip title={createAtTooltip} enableOnlyWithEllipsisPoints>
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
  }, [actions])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.actions}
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
        columns={columns}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default ApplicationSummary
