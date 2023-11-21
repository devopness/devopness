import React, { Fragment, useEffect, useState } from 'react'
import type { Column, RowOriginalProps } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useCronJobs from 'src/services/hooks/cronJobs'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

const EMPTY_CRON_JOBS = getImageAssetURLFor('cron_jobs_module.svg')

interface CronJobData extends SdkModels.CronJob {
  actions?: any
}

interface CronJobProps {
  projectId: number
  environmentId: number
}

function CronJobs({ projectId, environmentId }: CronJobProps) {
  const [
    tableData,
    setTableData,
  ] = useState<CronJobData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()

  const { cronJobs, isLoading } = useBreadcrumbState(
    useCronJobs(environmentId, currentPage)
  )

  const columns: Column<CronJobData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.yellow.700')}
          icon="alarmOn"
          value={
            <Tooltip
              title={data.value}
              enableOnlyWithEllipsisPoints
            >
              {data.value}
            </Tooltip>
          }
        />
      ),
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data) => (
        <CopyToClipboard index={`command${data.row.index}`}>
          <Tooltip
            title={data.value}
            enableOnlyWithEllipsisPoints
          >
            {data.value}
          </Tooltip>
        </CopyToClipboard>
      ),
    },
    {
      accessor: 'pattern_human_readable',
      Header: 'Frequency',
      Cell: (data) => (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data) => (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data) => {
        const { application }: RowOriginalProps<CronJobData> = data.row.original

        if (application) {
          return (
            <CellWrapper
              iconBackgroundColor={getColor('tailwind.purple.500')}
              icon="devices"
              value={
                <Tooltip
                  title={`${application.name}`}
                  enableOnlyWithEllipsisPoints
                >
                  <Link
                    isExternalUrl={false}
                    to={`../applications/${application.id}/`}
                  >
                    {application.name}
                  </Link>
                </Tooltip>
              }
            />
          )
        }

        return <Fragment>-</Fragment>
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize={'medium'}
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => {
              navigate(
                `/projects/${projectId}/environments/${environmentId}/cronjobs/${data.row.original.id}/`
              )
            }}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(cronJobs?.data)) {
      setTableData(cronJobs?.data)
    }
  }, [
    cronJobs?.data,
  ])

  useEffect(() => {
    if (cronJobs?.pageCount) {
      setPageCount(cronJobs?.pageCount)
    }
  }, [
    cronJobs?.pageCount,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.cronjobs}
      isEmpty={!tableData?.length}
      paginationData={{
        pageCount: cronJobs?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_CRON_JOBS,
      }}
    >
      <Table<CronJobData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightCronJob')}
      />
    </TableWrapper>
  )
}

export default CronJobs
