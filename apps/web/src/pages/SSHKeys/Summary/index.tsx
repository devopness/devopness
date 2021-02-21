import React, { useEffect, useState } from 'react'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useSSHKeys } from '../../../app/redux/ssh-keys'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import Button from '../../../components/Button'

import { getColor } from 'src/helpers/theme'

import { ActionsContainer } from './styled'

const EMPTY_SSH_KEYS = getImageAssetURLFor('servers_module.svg')

interface SshKeyRules extends SdkModels.SshKey {
  name: string;
  fingerprint: string;
  actions?: any;
}

const SSHKeys = () => {
  const [tableData, setTableData] = useState<SshKeyRules[]>([])

  const {
    sshKeys,
    fetchSSHKeysByProjectId,
    resetSSHKeysData
  } = useSSHKeys()

  const actions = (data: Cell<SshKeyRules>) => {
    return (
      <ActionsContainer key={data.row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          onClick={() => navigate(`${data.row.original.id}/`)}
        >
          Details
        </Button>
        <Button
          type='button'
          typeSize={'medium'}
          disabled
          onClick={() => navigate(`${data.row.original.id}/sync/`)}
        >
          Servers
        </Button>
      </ActionsContainer>
    )
  }

  const columns: Column<SshKeyRules>[] = [
    {
      accessor: 'name',
      Header: 'Name key',
      Cell: (data: Cell<SshKeyRules>) => (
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
      Cell: (data: Cell<SshKeyRules>) => (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      )
    },
    { accessor: 'actions', Header: '', Cell: (data: Cell<SshKeyRules>) => actions(data) },
  ]

  useEffect(() => {
    if (sshKeys.data) {
      setTableData(sshKeys.data)
    }
  }, [sshKeys.data])

  useEffect(() => {
    fetchSSHKeysByProjectId()

    return () => {
      resetSSHKeysData()
    }
  }, [])

  return (
    <Table<SshKeyRules>
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightSshKey')}
      loading={sshKeys.loading}
      skeletonImage={EMPTY_SSH_KEYS}
      buttonLoadingEffect
    />
  )
}

export default SSHKeys
