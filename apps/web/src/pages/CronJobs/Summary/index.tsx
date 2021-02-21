import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Column, Cell, RowOriginalProps } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import Button, { ButtonType } from '../../../components/Button'
import CellWrapper from '../../../components/Table/CellWrapper'
import Table from '../../../components/Table'
import Tooltip from '../../../components/Tooltip'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useCronJobs } from '../../../app/redux/cron-jobs'

import { getColor } from '../../../helpers/theme'

import { ActionsContainer, ButtonLink } from './styled'

const EMPTY_CRON_JOBS = getImageAssetURLFor('cron_jobs_module.svg')

interface CronJobData extends SdkModels.CronJob {
  actions?: any;
}

const CronJobs = () => {
  const [tableData, setTableData] = useState<CronJobData[]>([])

  const {
    cronJobs,
    fetchCronJobsByProjectId,
    resetCronJobData
  } = useCronJobs()

  const columns: Column<CronJobData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<CronJobData>) => <CellWrapper
        iconBackgroundColor={getColor('cronJob')}
        icon='alarmOn'
        value={
          <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
            {data.value}
          </Tooltip>
        }
      />
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data: Cell<CronJobData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      )
    },
    {
      accessor: 'pattern_human_readable',
      Header: 'Frequency',
      Cell: (data: Cell<CronJobData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      )
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data: Cell<CronJobData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      )
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data: Cell<CronJobData>) => {
        const values: RowOriginalProps<CronJobData> = data.row.original

        return (<CellWrapper
          iconBackgroundColor={getColor('applications')}
          icon='devices'
          value={
            <Tooltip title={`${values?.application?.name}`} enableOnlyWithEllipsisPoints>
              <ButtonLink
                onClick={() => navigate(`../applications/${values.application?.id}/`)}>
                {values.application?.name}
              </ButtonLink>
            </Tooltip>
          }
        />)
      }
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<CronJobData>) => (
        <ActionsContainer key={data.row.id} >
          <Button
            type='button'
            typeSize={'medium'}
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${data.row.original.id}/`)}
          >
            Details
          </Button>
        </ActionsContainer>
      )
    }
  ]

  useEffect(() => {
    if (cronJobs.data) {
      setTableData(cronJobs.data)
    }
  }, [cronJobs.data])

  useEffect(() => {
    fetchCronJobsByProjectId()
    return () => {
      resetCronJobData()
    }
  }, [])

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
