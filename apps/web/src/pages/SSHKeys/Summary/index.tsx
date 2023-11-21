import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'
import { Cell } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useSSHKeys from 'src/services/hooks/sshKeys'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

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

function SSHKeys({ projectId, environmentId }: SshKeysProps) {
  const [
    tableData,
    setTableData,
  ] = useState<SshKeyData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()

  const { sshKeys, isLoading } = useBreadcrumbState(
    useSSHKeys(parseInt(environmentId), currentPage)
  )

  const columns: Column<SshKeyData>[] = [
    {
      accessor: 'name',
      Header: 'Name key',
      Cell: (data) => (
        <CellWrapper
          icon="key"
          iconBackgroundColor={getColor('tailwind.red.400')}
          value={
            <Tooltip
              title={data.value}
              enableOnlyWithEllipsisPoints
            >
              {data.value}
            </Tooltip>
          }
        />
      ),
    },
    {
      accessor: 'fingerprint',
      Header: 'Fingerprint',
      Cell: (data) => (
        <Tooltip
          title={data.value}
          enableOnlyWithEllipsisPoints
        >
          {data.value}
        </Tooltip>
      ),
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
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
    if (sshKeys?.pageCount) {
      setPageCount(sshKeys?.pageCount)
    }
  }, [
    sshKeys?.pageCount,
  ])

  useEffect(() => {
    if (Array.isArray(sshKeys?.data)) {
      setTableData(sshKeys?.data)
    }
  }, [
    sshKeys?.data,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.ssh_keys}
      isEmpty={!tableData?.length}
      emptyData={{
        image: EMPTY_SSH_KEYS,
      }}
      paginationData={{
        pageCount: sshKeys?.pageCount || 0,
        paginationProps: pagination,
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
