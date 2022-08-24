import React, { useEffect, useState, useMemo, Fragment } from 'react'
import { Cell, Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import { ActionsContainer } from './styled'
import DeleteDialog from 'src/app/components/core/DeleteDialog'
import { useProfile } from 'src/app/redux/profile'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Table from 'src/components/Table'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useEnvironments } from 'src/redux/environments'
import { useTeams } from 'src/redux/teams'

const EMPTY_ENVIRONMENTS = getImageAssetURLFor('environments_module.svg')

interface DeleteInvitation {
  id: number
  teamId: number
  name: string | undefined
  created_at: string | undefined
  updated_at: string | undefined
}

interface MembersData extends SdkModels.MemberRelation {
  actions?: any
}

const InvitationsSummary = () => {
  const [tableData, setTableData] = useState<SdkModels.MemberRelation[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<DeleteInvitation | null>(
    null
  )
  const { notifySuccess } = useNotifications()

  const {
    members,
    listTeamMembers,
    deleteTeamMember,
    resetTeamMemberSuccess,
    resetTeamMemberData,
  } = useTeams()
  const { openedEnvironment } = useEnvironments()
  const { profile } = useProfile()

  const environmentData = openedEnvironment.data

  const hasTeams = useMemo(() => {
    if (environmentData !== null) {
      return environmentData.teams.length > 0
    }
    return true
  }, [environmentData])

  const teamId = useMemo(() => {
    if (environmentData !== null) {
      const [firstTeam] = environmentData.teams
      return firstTeam ? firstTeam.id : null
    }
    return null
  }, [environmentData])

  const handleDeleteDialog = (memberData: SdkModels.MemberRelation): void => {
    if (teamId) {
      const deleteItem = {
        id: memberData.user.id,
        teamId: teamId,
        name: memberData.user.name,
        created_at: memberData.user.created_at,
        updated_at: memberData.user.updated_at,
      }
      setDeleteDialogIsOpen(true)
      setDeleteItemData(deleteItem)
    }
  }

  const handleDeleteTeamMember = (): void => {
    const teamId = deleteItemData!.teamId
    const memberId = deleteItemData!.id

    if (teamId && memberId) {
      deleteTeamMember(teamId, memberId)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const mountMembersTableData = (memberList: SdkModels.MemberRelation[]) => {
    setTableData(memberList)
  }

  const isTheCreator = useMemo(() => {
    const environmentData = openedEnvironment.data
    const profileData = profile.data
    if (environmentData !== null && profileData !== null) {
      return Boolean(profileData.id === environmentData.created_by_user?.id)
    }
    return false
  }, [openedEnvironment.data, profile.data])

  const columns: Column<MembersData>[] = [
    {
      accessor: 'user',
      Header: 'USER',
      Cell: (data) => {
        const user_name: any = data.row.original.user?.name
        return user_name || '—'
      },
    },
    {
      accessor: 'role',
      Header: 'Mail',
      Cell: (data) => {
        return (
          <CopyToClipboard index={`key${data.row.index}`}>
            {data.row.original.user?.email}
          </CopyToClipboard>
        )
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize="medium"
            color={getColor('gray50')}
            icon="delete"
            buttonType={ButtonType.OutlinedAuxiliary}
            disabled={!isTheCreator}
            onClick={() => {
              handleDeleteDialog(data.row.original)
            }}
            title={
              isTheCreator
                ? ''
                : 'Only the owner of the project can manage members'
            }
          >
            REMOVE
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (members.success && teamId) {
      listTeamMembers(teamId)
      notifySuccess(members.success)
      resetTeamMemberSuccess()
    }
  }, [members.success, teamId])

  useEffect(() => {
    if (members.data) {
      mountMembersTableData(members.data)
    }
  }, [members.data])

  useEffect(() => {
    if (teamId !== null) {
      listTeamMembers(teamId)
    }
  }, [teamId])

  useEffect(() => {
    return () => {
      resetTeamMemberData()
    }
  }, [])

  return (
    <Fragment>
      <DeleteDialog
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteTeamMember}
        item={deleteItemData}
      />
      <TableWrapper
        isLoading={(members.loading || members.data === null) && hasTeams}
        loadingTableCells={loadingTableCells.environment_members}
        isEmpty={!tableData?.length}
        emptyData={{
          image: EMPTY_ENVIRONMENTS,
        }}
      >
        <Table<MembersData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightApplications')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default InvitationsSummary
