import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import { useSSHKeys } from 'app/redux/ssh-keys'
import ListTable from 'app/components/core/ListTable'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import Tooltip from 'app/components/core/Tooltip'
import { getColor } from 'app/helpers/theme'

import Button from '../../../components/Buttons'
import { ActionsContainer } from './styled'

const SSHPage = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState([])

  const { sshKeys, fetchSSHKeysByProjectId } = useSSHKeys()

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

  const setTooltipOfText = (value) => (<>
    <Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>
  </>)

  const columns = [
    {
      accessor: 'name',
      Header: 'Name key',
      Cell: data => (
        <>
          <FirstCell
            icon={'key'}
            value={setTooltipOfText(data.value)}
            color={getColor('sshKey')}
          />
        </>
      )
    },
    { accessor: 'fingerprint', Header: 'Fingerprint', Cell: data => setTooltipOfText(data.value) },
    { accessor: 'actions', Header: '', Cell: data => actions(data) },
  ]

  useEffect(() => {
    setTableData(sshKeys.data)
    setLoadData(false)
  }, [sshKeys.data])

  useEffect(() => {
    fetchSSHKeysByProjectId()
    setLoadData(true)
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={tableData || []}
        color={getColor('sshKey')}
        hoverColor={getColor('lightSshKey')}
        loading={loadData}
        tableModule='ssh_keys'
        buttons
      />
    </>
  )
}

export default SSHPage
