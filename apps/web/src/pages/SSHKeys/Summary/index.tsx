import React, { useEffect, useState } from 'react'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import Button, { ButtonType } from 'src/components/Button'

import TableWrapper from 'src/common/TableWrapper'

import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'

import { useSSHKeys } from 'src/app/redux/ssh-keys'

import useLocation from 'src/hooks/useLocation'

import loadingTableCells from 'src/assets/static/loadingTableCells'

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
            buttonType={ButtonType.OutlinedSecondary}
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
    <TableWrapper
      isLoading={sshKeys.loading}
      loadingTableCells={loadingTableCells.ssh_keys}
      isEmpty={!tableData?.length}
      emptyData={{
        image: EMPTY_SSH_KEYS,
      }}
    >
      <Table<SshKeyData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightSshKey')}
      />
    </TableWrapper>
  )
}

export default SSHKeys
