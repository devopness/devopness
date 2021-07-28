import React, { useEffect, useState } from 'react'
import { Cell, Column, RowOriginalProps } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import CellWrapper from 'src/components/Table/CellWrapper'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import Button, { ButtonType } from 'src/components/Button'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import { getImageAssetURLFor } from 'src/helpers/assets'
import { useCronJobs } from 'src/redux/cron-jobs'
import { getColor } from 'src/helpers/theme'
import useLocation from 'src/hooks/useLocation'

import { ActionsContainer, Link } from './styled'

const EMPTY_CRON_JOBS = getImageAssetURLFor('cron_jobs_module.svg')

interface CronJobData extends SdkModels.CronJob {
  actions?: any
}

interface CronJobProps {
  projectId: number
  environmentId: number
}

const CronJobs = ({ projectId, environmentId }: CronJobProps) => {
  const [tableData, setTableData] = useState<CronJobData[]>([])
  const { navigate } = useLocation()
  const { cronJobs } = useCronJobs()

  const columns: Column<CronJobData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<CronJobData>) => (
        <CellWrapper
          iconBackgroundColor={getColor('cronJob')}
          icon="alarmOn"
          value={
            <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
              {data.value}
            </Tooltip>
          }
        />
      ),
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data: Cell<CronJobData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'pattern_human_readable',
      Header: 'Frequency',
      Cell: (data: Cell<CronJobData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data: Cell<CronJobData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data: Cell<CronJobData>) => {
        const { application }: RowOriginalProps<CronJobData> = data.row.original

        if (application) {
          return (
            <CellWrapper
              iconBackgroundColor={getColor('applications')}
              icon="devices"
              value={
                <Tooltip
                  title={`${application.name}`}
                  enableOnlyWithEllipsisPoints
                >
                  <Link to={`../applications/${application.id}/`}>
                    {application.name}
                  </Link>
                </Tooltip>
              }
            />
          )
        }
        return '—'
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<CronJobData>) => (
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
    if (Array.isArray(cronJobs.data)) {
      setTableData(cronJobs.data)
    }
  }, [cronJobs.data])

  return (
    <TableWrapper
      isLoading={cronJobs.loading}
      loadingTableCells={loadingTableCells.cronjobs}
      isEmpty={!tableData?.length}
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
