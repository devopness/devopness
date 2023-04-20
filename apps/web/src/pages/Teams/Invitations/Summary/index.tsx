import React, { Fragment, useEffect, useState } from 'react'
import { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { RouteComponentProps } from '@reach/router'
import moment from 'moment'

import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import Tooltip from '../../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../../helpers/assets'
import { getColor } from '../../../../helpers/theme'
import { TableIconContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'
import int from 'src/utils/int'

const EMPTY_INVITATIONS = getImageAssetURLFor('network_rules_module.svg')

interface TeamInvitationData extends SdkModels.Invitation {
  email: string
  status_human_readable: string
  createdAt?: any
  actions?: React.ReactNode
}

interface TeamInvitationProps extends RouteComponentProps {
  teamId: string
  projectId: string
}

const setTooltipOfText = (value: string) => (
  <Tooltip title={value} enableOnlyWithEllipsisPoints>
    {value}
  </Tooltip>
)

const TeamInvitation = ({ teamId, projectId }: TeamInvitationProps) => {
  const { navigate } = useLocation()
  const [tableData, setTableData] = useState<TeamInvitationData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const { data: teamInvitations, isLoading } = useBreadcrumbState(
    useTeam(Number(teamId), {}, currentPage)
  )
  const { project, loading: isLoadingProject } = useProject(int(projectId), {
    revalidateOnFocus: true,
  })
  const { profile, isLoading: isLoadingProfile } = useProfile({
    revalidateOnFocus: true,
  })
  const columns: Column<TeamInvitationData>[] = [
    {
      accessor: 'email',
      Header: 'E-mail',
      Cell: (data) => (
        <TableIconContainer>
          <CellWrapper
            icon="mdGroup"
            iconBackgroundColor={getColor('teams')}
            value={setTooltipOfText(data.row.original.email)}
          />
        </TableIconContainer>
      ),
    },
    {
      accessor: 'status_human_readable',
      Header: 'Status',
      Cell: (data) => (
        <Fragment>{data.row.original.status_human_readable}</Fragment>
      ),
    },
    {
      accessor: 'created_at',
      Header: 'Created at',
      Cell: (data) => {
        const { created_at } = data.row.original

        if (created_at) {
          return (
            <Fragment>
              {moment(created_at).format('DD MMM YYYY, HH:mm a')}
            </Fragment>
          )
        }

        return <Fragment>—</Fragment>
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: <></>,
    },
  ]

  useEffect(() => {
    if (profile && project) {
      if (profile.id !== project.data.created_by_user?.id) {
        navigate(`/projects/${projectId}/environments/`)
      }
    }
  }, [navigate, profile, project, projectId])

  useEffect(() => {
    if (
      Array.isArray(teamInvitations?.invitations.data) &&
      teamInvitations?.invitations.data
    ) {
      setTableData(teamInvitations?.invitations.data)
    }
  }, [teamInvitations?.invitations.data])

  useEffect(() => {
    if (teamInvitations?.invitations.pageCount) {
      setPageCount(teamInvitations?.invitations.pageCount)
    }
  }, [setPageCount, teamInvitations?.invitations.pageCount])

  return (
    <Fragment>
      <TableWrapper
        isLoading={isLoading || isLoadingProject || isLoadingProfile}
        loadingTableCells={loadingTableCells.teams_invitations}
        isEmpty={!tableData?.length}
        paginationData={{
          pageCount: teamInvitations?.invitations.pageCount || 0,
          paginationProps: pagination,
        }}
        emptyData={{
          image: EMPTY_INVITATIONS,
        }}
      >
        <Table<TeamInvitationData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightTeams')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default TeamInvitation
