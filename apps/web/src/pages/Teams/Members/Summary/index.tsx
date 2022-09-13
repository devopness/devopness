import React, { Fragment, useEffect, useState } from 'react'
import { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { RouteComponentProps } from '@reach/router'

import Button, { ButtonType } from '../../../../components/Button'
import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import Tooltip from '../../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../../helpers/assets'
import { getColor } from '../../../../helpers/theme'
import { ActionsContainer, TableIconContainer } from './styled'
import DeleteDialog from 'src/app/components/core/DeleteDialog'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotificationWithEffect } from 'src/hooks/notification'
import usePagination from 'src/hooks/usePagination'
import useTeam from 'src/services/hooks/team'

const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')
const DELETE_CONFIG_FILE_SUCCESS = 'Team member removed'

interface TeamMemberData extends SdkModels.Member {
  name: string
  email: string
  actions?: any
}

interface TeamMemberProps extends RouteComponentProps {
  teamId: string
}

interface DeleteTeamMember {
  id: number
  name: string
  created_at: string
  updated_at: string
}

const setTooltipOfText = (value: string) => (
  <Tooltip title={value} enableOnlyWithEllipsisPoints>
    {value}
  </Tooltip>
)

const TeamMember = ({ teamId }: TeamMemberProps) => {
  const [tableData, setTableData] = useState<TeamMemberData[]>([])
  const [deleteItemData, setDeleteItemData] = useState<DeleteTeamMember | null>(
    null
  )
  const { pagination, currentPage, setPageCount } = usePagination()
  const [notification, setNotification] = useState<string | null>(null)
  const {
    team: teamMembers,
    isLoading,
    removeTeamMember,
    mutate,
  } = useBreadcrumbState(useTeam(Number(teamId), {}, currentPage))

  const columns: Column<TeamMemberData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <TableIconContainer>
          <CellWrapper
            icon="mdGroup"
            iconBackgroundColor={getColor('teams')}
            value={setTooltipOfText(data.row.original.name)}
          />
          {data.row.original.user.name}
        </TableIconContainer>
      ),
    },
    {
      accessor: 'email',
      Header: 'Email',
      Cell: (data) => <Fragment>{data.row.original.user.email}</Fragment>,
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer key={data.row.id}>
          <Button
            icon="delete"
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            borderColor={getColor('gray30')}
            color={getColor('gray30')}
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
    if (Array.isArray(teamMembers?.members.data)) {
      setTableData(teamMembers?.members.data)
    }
  }, [teamMembers?.members.data])

  useEffect(() => {
    if (teamMembers?.members.pageCount) {
      setPageCount(teamMembers?.members.pageCount)
    }
  }, [teamMembers?.members.pageCount])

  const handleDeleteTeamMember = async (): Promise<void> => {
    if (deleteItemData) {
      setDeleteItemData(null)
      await removeTeamMember(Number(teamId), Number(deleteItemData.id), () => {
        mutate()
        setNotification(DELETE_CONFIG_FILE_SUCCESS)
      })
    }
  }

  const handleDeleteDialog = (teamMemberData: Record<string, any>): void => {
    const deleteItem = {
      id: teamMemberData.user.id,
      name: teamMemberData.user.name,
      created_at: teamMemberData.created_at,
      updated_at: teamMemberData.updated_at,
    }

    setDeleteItemData(deleteItem)
  }

  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )

  return (
    <Fragment>
      <DeleteDialog
        label="You are about to delete this team member"
        handleClose={() => setDeleteItemData(null)}
        isOpen={!!deleteItemData}
        onDelete={handleDeleteTeamMember}
        item={deleteItemData}
      />

      <TableWrapper
        isLoading={isLoading}
        loadingTableCells={loadingTableCells.network_rules}
        isEmpty={!tableData?.length}
        paginationData={{
          pageCount: teamMembers?.members.pageCount || 0,
          paginationProps: pagination,
        }}
        emptyData={{
          image: EMPTY_NETWORK_RULES,
        }}
      >
        <Table<TeamMemberData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightTeams')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default TeamMember
