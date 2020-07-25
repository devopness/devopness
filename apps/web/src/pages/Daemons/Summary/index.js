import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import empty_daemons from 'assets/images/daemons_module.svg'

import { useDaemons } from 'app/redux/daemons'

import Button from '../../../components/Buttons'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import Tooltip from 'app/components/core/Tooltip'

import { getColor } from 'app/helpers/theme'

import { ActionsContainer } from './styled'

const DaemonsSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState([])

  const { daemons, fetchDaemonsByProjectId } = useDaemons()

  const setTooltipOfText = value => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data => <FirstCell
        color={getColor('daemon')}
        icon={'eye2Line'}
        value={setTooltipOfText(data.value)}
      />
    },
    {
      accessor: 'command',
      Header: 'Command',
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
    setLoadData(false)
    setTableData(daemons.data)
  }, [daemons.data])

  useEffect(() => {
    fetchDaemonsByProjectId()
    setLoadData(true)
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={tableData || []}
        loading={loadData}
        color={getColor('daemon')}
        hoverColor={getColor('lightDaemon')}
        skeletonImage={empty_daemons}
        buttons
      />
    </>
  )
}

export default DaemonsSummary
