import React, { Fragment, useState } from 'react'
import type { Column } from 'react-table'

import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Alert } from 'src/components/Forms'
import Table from 'src/components/Table'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { TableIconContainer } from 'src/pages/Teams/Invitations/Summary/styled'
import { useUserTeamInvitations as useTeamInvitationList } from 'src/services/hooks/profileTeamInvitationList'
import useTeamInvitation from 'src/services/hooks/teamInvitation'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { formatDateTime } from 'src/utils/timeFormatters'

const EMPTY_INVITATIONS = getImageAssetURLFor('network_rules_module.svg')

interface TeamInvitationData {
  project: { name: string; id: number }
  team: { name: string }
  created_at: Date
  status: string
  actions?: any
  id: string
}

function TeamsInvitationsSummary() {
  const { pagination, currentPage } = usePagination()
  const { notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)
  const {
    data: teamsInvitations,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useTeamInvitationList({ page: currentPage ?? undefined })
  )
  const { isAccepting, accept } = useTeamInvitation()

  const handleAcceptInvitation = (id: string, projectId: number) => {
    accept(
      id,
      () => {
        notifySuccess('Invite accepted')
        navigate(`/project/${projectId}/environments`)
      },
      (error: any) => {
        if (error?.errors) {
          const parsedError = parseApiError(error)

          setFormError(parsedError.formError.apiMessage)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  const columns: Column<TeamInvitationData>[] = [
    {
      accessor: 'project',
      Header: 'PROJECT NAME',
      Cell: (data) => (
        <TableIconContainer>
          {data.row.original.project.name}
        </TableIconContainer>
      ),
    },
    {
      accessor: 'team',
      Header: 'TEAM NAME',
      Cell: (data) => (
        <TableIconContainer>{data.row.original.team.name}</TableIconContainer>
      ),
    },
    {
      accessor: 'created_at',
      Header: 'CREATED AT',
      Cell: (data) => {
        const { created_at } = data.row.original

        return <Fragment>{formatDateTime(String(created_at))}</Fragment>
      },
    },
    {
      accessor: 'status',
      Header: 'STATUS',
      Cell: (data) => (
        <TableIconContainer>{data.row.original.status}</TableIconContainer>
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
            borderColor={getColor('gray30')}
            color={getColor('gray30')}
            disabled={isAccepting}
            onClick={() =>
              handleAcceptInvitation(
                data.row.original.id,
                data.row.original.project.id
              )
            }
          >
            ACCEPT INVITATION
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  return (
    <Fragment>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError}
        />
      )}

      <TableWrapper
        isLoading={isLoading}
        isEmpty={!teamsInvitations?.length}
        paginationData={{
          pageCount: pageCount,
          paginationProps: pagination,
        }}
        emptyData={{
          image: EMPTY_INVITATIONS,
          message: 'You have no pending team invites',
        }}
      >
        <Table
          columns={columns}
          data={teamsInvitations as any}
          hoverColor={getColor('lightTeams')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default TeamsInvitationsSummary
