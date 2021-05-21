import React, { useEffect, useState } from 'react'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useSSHKeys } from '../../../app/redux/ssh-keys'

import Table from '../../../components/Table'
import LoadingTable from 'src/components/Table/Loading'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import Button from '../../../components/Button'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import { getColor } from 'src/helpers/theme'
import useLocation from 'src/hooks/useLocation'

import { ActionsContainer } from './styled'

const EMPTY_SSH_KEYS = getImageAssetURLFor('servers_module.svg')

interface SshKeyData extends SdkModels.SshKey {
  name: string
  fingerprint: string
  actions?: any
}

interface SshKeysProps {
  projectId: string
  environmentId: string
}

const SSHKeys = ({ projectId, environmentId }: SshKeysProps) => {
  const [tableData, setTableData] = useState<SshKeyData[]>([])
  const { navigate } = useLocation()

  const { sshKeys } = useSSHKeys()

  const columns: Column<SshKeyData>[] = [
    {
      accessor: 'name',
      Header: 'Name key',
      Cell: (data: Cell<SshKeyData>) => (
        <CellWrapper
          icon="key"
          iconBackgroundColor={getColor('sshKey')}
          value={
            <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
              {data.value}
            </Tooltip>
          }
        />
      ),
    },
    {
      accessor: 'fingerprint',
      Header: 'Fingerprint',
      Cell: (data: Cell<SshKeyData>) => (
        <Tooltip title={data.value} enableOnlyWithEllipsisPoints>
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<SshKeyData>) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize="medium"
            onClick={() => {
              navigate(
                `/projects/${projectId}/environments/${environmentId}/ssh-keys/${data.row.original.id}/`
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
    if (Array.isArray(sshKeys.data)) {
      setTableData(sshKeys.data)
    }
  }, [sshKeys.data])

  return (
    <>
      {sshKeys.loading && <LoadingTable cells={loadingTableCells.ssh_keys} />}
      {!sshKeys.loading && sshKeys.data && (
        <Table<SshKeyData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightSshKey')}
          loading={sshKeys.loading}
          skeletonImage={EMPTY_SSH_KEYS}
          buttonLoadingEffect
        />
      )}
    </>
  )
}

export default SSHKeys
