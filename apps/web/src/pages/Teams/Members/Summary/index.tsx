import React, { Fragment, useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import Button, { ButtonType } from '../../../../components/Button'
import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import Tooltip from '../../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../../helpers/assets'
import { getColor } from '../../../../helpers/theme'
import { TableIconContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import { navigateTo } from 'src/hooks/breadcrumb'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotificationWithEffect } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

const EMPTY_MEMBERS = getImageAssetURLFor('network_rules_module.svg')

export interface TeamMemberData extends SdkModels.Member {
  name: string
  email: string
  actions?: any
}

interface TeamMemberProps extends RouteComponentProps {
  teamId: string
  projectId: string
}

const setTooltipOfText = (value: string) => (
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

function TeamMember({ teamId, projectId }: TeamMemberProps) {
  const { navigate } = useLocation()
  const [
    tableData,
    setTableData,
  ] = useState<TeamMemberData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const [
    notification,
    setNotification,
  ] = useState<string | null>(null)
  const { data: teamMembers, isLoading } = useBreadcrumbState(
    useTeam(Number(teamId), {}, currentPage)
  )
  const { data: project, isLoading: isLoadingProject } = useProject(
    int(projectId),
    {
      revalidateOnFocus: true,
    }
  )
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.created_by_user?.id) {
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [
    navigate,
    profile,
    project,
    projectId,
  ])

  const columns: Column<TeamMemberData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <TableIconContainer>
          <CellWrapper
            icon="mdGroup"
            iconBackgroundColor={getColor('tailwind.fuchsia.600')}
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
        <ActionsContainer key={data.row.original.user.id}>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            borderColor={getColor('primary')}
            color={getColor('primary')}
            onClick={navigateTo(
              `/projects/${projectId}/teams/${teamId}/members/${data.row.original.user.id}/`
            )}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(teamMembers?.members.data) && teamMembers?.members.data) {
      setTableData(teamMembers?.members.data)
    }
  }, [
    teamMembers?.members.data,
  ])

  useEffect(() => {
    if (teamMembers?.members.pageCount) {
      setPageCount(teamMembers?.members.pageCount)
    }
  }, [
    teamMembers?.members.pageCount,
  ])

  useNotificationWithEffect(
    () => setNotification(null),
    notification,
    'success'
  )

  return (
    <Fragment>
      <TableWrapper
        isLoading={isLoading || isLoadingProject || isLoadingProfile}
        loadingTableCells={loadingTableCells.teams_members}
        isEmpty={!tableData?.length}
        paginationData={{
          pageCount: teamMembers?.members.pageCount || 0,
          paginationProps: pagination,
        }}
        emptyData={{
          image: EMPTY_MEMBERS,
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
