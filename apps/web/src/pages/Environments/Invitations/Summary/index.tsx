import React, { useEffect, useState, Fragment } from 'react'
import { Cell, Column } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import DeleteDialog from 'src/app/components/core/DeleteDialog'
import Table from 'src/components/Table'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import { useNotifications } from 'src/hooks/notification'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { useInvitations } from 'src/redux/invitations'
import { useTeams } from 'src/redux/teams'

import { ActionsContainer } from './styled'

const EMPTY_ENVIRONMENTS = getImageAssetURLFor('environments_module.svg')

interface DeleteInvitation {
  teamId: number | undefined
  memberId: number | undefined
  id: string
  name: string | undefined
  created_at: string | undefined
  updated_at: string | undefined
}

interface InvitationData extends SdkModels.Invitation {
  status_human_readable?: string
  actions?: any
}

const InvitationsSummary = ({ environmentId }: any) => {
  const [tableData, setTableData] = useState<SdkModels.Invitation[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<DeleteInvitation | null>(
    null
  )

  const { notifySuccess } = useNotifications()

  const { invitations, fetchEnvironmentInvitations } = useInvitations()
  const { teams, deleteTeamMember, resetEnvironmentTeamsSuccess } = useTeams()

  const handleDeleteDialog = (variableData: SdkModels.Invitation): void => {
    const deleteItem = {
      teamId: variableData.team?.id,
      memberId: variableData.user?.id,
      id: variableData.id,
      name: variableData.user?.name,
      created_at: variableData.created_at,
      updated_at: variableData.updated_at,
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem)
  }

  const handleDeleteTeamMember = (): void => {
    if (deleteItemData && deleteItemData.teamId && deleteItemData.memberId) {
      deleteTeamMember(deleteItemData.teamId, deleteItemData.memberId)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const mountInvitationsTableData = (invitations: SdkModels.Invitation[]) => {
    setTableData(invitations)
  }

  const columns: Column<InvitationData>[] = [
    {
      accessor: 'user',
      Header: 'Member',
      Cell: (data: Cell<InvitationData>) => {
        const user_name: any = data.row.original.user?.name
        return user_name || '—'
      },
    },
    {
      accessor: 'email',
      Header: 'Mail',
      Cell: (data: Cell<InvitationData>) => {
        return (
          <CopyToClipboard index={`key${data.row.index}`}>
            {data.row.original.email}
          </CopyToClipboard>
        )
      },
    },
    {
      accessor: 'status_human_readable',
      Header: 'Status',
      Cell: (data: Cell<InvitationData>) => {
        const status = data.row.original.status_human_readable
        return status || '—'
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<InvitationData>) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize="medium"
            color={getColor('gray50')}
            icon="delete"
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => {
              handleDeleteDialog(data.row.original)
            }}
          >
            REMOVE
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (teams.success) {
      fetchEnvironmentInvitations(Number(environmentId))
      notifySuccess(teams.success)
      resetEnvironmentTeamsSuccess()
    }
  }, [teams.success])

  useEffect(() => {
    if (invitations.data) {
      mountInvitationsTableData(invitations.data)
    }
  }, [invitations.data])

  return (
    <Fragment>
      <DeleteDialog
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteTeamMember}
        item={deleteItemData}
      />
      <TableWrapper
        isLoading={invitations.loading}
        loadingTableCells={loadingTableCells.environment_invitations}
        isEmpty={!tableData?.length}
        emptyData={{
          image: EMPTY_ENVIRONMENTS,
        }}
      >
        <Table<InvitationData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightApplications')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default InvitationsSummary
