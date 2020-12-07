import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import empty_cron_jobs from 'assets/images/cron_jobs_module.svg'

import { useCronJobs } from '../../../app/redux/cron-jobs'

import Button, { ButtonType } from '../../../components/Button'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../app/components/core/ListTable'
import Tooltip from '../../../app/components/core/Tooltip'

import { getColor } from '../../../app/helpers/theme'

import { ActionsContainer, ButtonLink } from './styled'
import { SdkModels } from '@devopness/sdk-js'

const CronJobsSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState<SdkModels.CronJob[]>([])

  const { cronJobs, fetchCronJobsByProjectId } = useCronJobs()

  const setTooltipOfText = (value: any) => (
    <Tooltip
      title={value}
      onlyWithEllipsisPoints
      styles={null}
      disabled={false}
      simpleText={false}
    >
      {value}
    </Tooltip>
  )

  const setColumnWithIcon = ({ color, icon, value }: Record<string, any>) => {
    return (
      <FirstCell
        color={color}
        icon={icon}
        value={
          <Tooltip
            title={value?.application?.name}
            onlyWithEllipsisPoints
            styles={null}
            disabled={false}
            simpleText={false}
          >
            <ButtonLink
              onClick={() => navigate(`../applications/${value.application?.id}/`)}>
              {value.application?.name}
            </ButtonLink>
          </Tooltip>
        }
      />
    )
  }

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: any) => <FirstCell
        color={getColor('cronJob')}
        icon={'alarmOn'}
        value={setTooltipOfText(data.value)}
      />
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data: any) => setTooltipOfText(data.value)
    },
    {
      accessor: 'pattern_human_readable',
      Header: 'Frequency',
      Cell: (data: any) => setTooltipOfText(data.value)
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data: any) => setTooltipOfText(data.value)
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data: any) => {
        const value = data.row.original
        const columnWithIconData = {
          color: getColor('applications'),
          icon: 'devices',
          value
        }

        return setColumnWithIcon(columnWithIconData)
      }
    },
    {
      accessor: 'action',
      Header: '',
      Cell: (data: any) => actions(data)
    }
  ]

  const actions = (data: any) => {
    return (
      <ActionsContainer key={data.row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          buttonType={ButtonType.OutlinedSecondary}
          onClick={() => navigate(`${data.row.original.id}/`)}
        >
          Details
        </Button>
        <Button
          type='button'
          typeSize={'medium'}
          onClick={() => navigate(`${data.row.original.id}/sync/`)}
        >
          Servers
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    if (cronJobs.data) {
      setTableData(cronJobs.data)
      setLoadData(false)
    }
  }, [cronJobs.data])

  useEffect(() => {
    fetchCronJobsByProjectId()
    setLoadData(true)
  }, [])

  return (
    <ListTable
      columns={columns}
      data={tableData}
      loading={loadData}
      color={getColor('cronJob')}
      hoverColor={getColor('lightCronJob')}
      skeletonImage={empty_cron_jobs}
      buttons
    />
  )
}

export default CronJobsSummary
