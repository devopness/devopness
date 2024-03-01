import React, { Fragment, useEffect } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import Tooltip from '../../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../../helpers/assets'
import { getColor } from '../../../../helpers/theme'
import { TableIconContainer } from './styled'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import { useTeamInvitations } from 'src/services/hooks/team/teamInvitationList'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'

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
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

function TeamInvitation({ teamId, projectId }: TeamInvitationProps) {
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: tableData,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useTeamInvitations({
      teamId: Number(teamId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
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
  const columns: Column<TeamInvitationData>[] = [
    {
      accessor: 'email',
      Header: 'E-mail',
      Cell: (data) => (
        <TableIconContainer>
          <CellWrapper
            icon="mdGroup"
            iconBackgroundColor={getColor('tailwind.fuchsia.600')}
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

        return <Fragment>{formatDateTime(created_at)}</Fragment>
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

  return (
    <Fragment>
      <TableWrapper
        isLoading={isLoading || isLoadingProject || isLoadingProfile}
        isEmpty={!tableData?.length}
        paginationData={{
          pageCount: pageCount,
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
