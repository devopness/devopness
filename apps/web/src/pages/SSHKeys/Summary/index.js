import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import empty_ssh_keys from 'assets/images/ssh_keys_module.svg'

import { useSSHKeys } from 'app/redux/ssh-keys'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import Button from '../../../components/Button'

import { getColor } from 'src/helpers/theme'

import { ActionsContainer } from './styled'

const SSHKeys = () => {
  const [tableData, setTableData] = useState([])

  const {
    sshKeys,
    fetchSSHKeysByProjectId,
    resetSSHKeysData
  } = useSSHKeys()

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

  const columns = [
    {
      accessor: 'name',
      Header: 'Name key',
      Cell: data => (
        <CellWrapper
          icon='key'
          iconBackgroundColor={getColor('sshKey')}
          value={
            <Tooltip
              title={data.value}
              enableOnlyWithEllipsisPoints
            >
              {data.value}
            </Tooltip>
          }
        />
      )
    },
    {
      accessor: 'fingerprint',
      Header: 'Fingerprint',
      Cell: data => (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      )
    },
    { accessor: 'actions', Header: '', Cell: data => actions(data) },
  ]

  useEffect(() => {
    setTableData(sshKeys.data)
  }, [sshKeys.data])

  useEffect(() => {
    fetchSSHKeysByProjectId()

    return () => {
      resetSSHKeysData()
    }
  }, [])

  return (
    <Table
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightSshKey')}
      loading={sshKeys.loading}
      skeletonImage={empty_ssh_keys}
      buttonLoadingEffect
    />
  )
}

export default SSHKeys
