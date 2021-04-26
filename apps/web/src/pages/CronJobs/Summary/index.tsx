import { ActionsContainer, ButtonLink } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Cell, Column, RowOriginalProps } from 'react-table'
import React, { useEffect, useState } from 'react'

import CellWrapper from 'src/components/Table/CellWrapper'
import { SdkModels } from '@devopness/sdk-js'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useCronJobs } from 'src/redux/cron-jobs'
import useLocation from 'src/hooks/useLocation'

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
                  <ButtonLink
                    onClick={() =>
                      navigate(`../applications/${application.id}/`)
                    }
                  >
                    {application.name}
                  </ButtonLink>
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
    <Table<CronJobData>
      columns={columns}
      data={tableData}
      loading={cronJobs.loading}
      hoverColor={getColor('lightCronJob')}
      skeletonImage={EMPTY_CRON_JOBS}
      buttonLoadingEffect
    />
  )
}

export default CronJobs
