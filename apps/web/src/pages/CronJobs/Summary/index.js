import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

import { useCronJobs } from 'app/redux/cron-jobs'

import Button from '../../../components/Buttons'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import Tooltip from 'app/components/core/Tooltip'

import { getColor } from 'app/helpers/theme'

import { ActionsContainer } from './styled'

const CronJobsSummary = () => {
  const { cronJobs, fetchCronJobsByProjectId } = useCronJobs()

  const loadedData = (cronJobs && cronJobs.data && cronJobs.data.length > 0) || false
  const cronJobsData = loadedData ? cronJobs.data : []

  const setTooltipOfText = value => (<Tooltip title={value} onlyWithEllipsisPoints simpleText>{value}</Tooltip>)

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data => <FirstCell
        color={getColor('cronJob')}
        icon={'alarmOn'}
        value={setTooltipOfText(data.value)}
      />
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: data => setTooltipOfText(data.value)
    },
    {
      accessor: 'pattern_human_readable',
      Header: 'Frequency',
      Cell: data => setTooltipOfText(data.value)
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: data => setTooltipOfText(data.value)
    },
    {
      accessor: 'auto_generated',
      Header: 'Auto-generated',
      Cell: data => data.value ? 'Yes ' : 'No'
    },
    {
      accessor: 'action',
      Header: '',
      Cell: data => actions(data)
    }
  ]

  const actions = data => {
    const { row } = data

    return (
      <ActionsContainer key={row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          buttonType='outlinedSecondary'
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>
        <Button
          type='button'
          typeSize={'medium'}
          onClick={() => navigate(`${row.original.id}/sync/`)}
        >
          Servers
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    fetchCronJobsByProjectId()
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={cronJobsData}
        loading={!loadedData}
        color={getColor('cronJob')}
        hoverColor={getColor('lightCronJob')}
        buttons
      />
    </>
  )
}

export default CronJobsSummary
