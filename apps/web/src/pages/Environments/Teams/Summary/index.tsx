import React, { useEffect, useState } from 'react'
import { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import { ActionsContainer } from './styled'
import DeleteDialog from 'src/app/components/core/DeleteDialog'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeamsByEnvironment from 'src/services/hooks/teamsByEnvironment'
import int from 'src/utils/int'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface TeamMembershipsTableData extends SdkModels.TeamRelation {
  actions?: JSX.Element
}

interface TeamMembershipProps {
  environmentId: string
  projectId: string
}

const TeamMembership = ({ environmentId, projectId }: TeamMembershipProps) => {
  const { project } = useProject(projectId)
  const { profile } = useProfile()
  const { notifySuccess, notifyError } = useNotifications()

  const [deleteDialogData, setDeleteDialogData] =
    useState<null | SdkModels.TeamRelation>(null)
  const [isProjectOwner, setIsProjectOwner] = useState(false)

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: teams,
    isLoading,
    unlinkTeam,
    mutate,
  } = useBreadcrumbState(useTeamsByEnvironment(int(environmentId), currentPage))

  useEffect(() => {
    if (teams?.pageCount) {
      setPageCount(teams?.pageCount)
    }
  }, [teams?.pageCount])

  useEffect(() => {
    if (!project?.data || !profile) return
    const isProjectOwner = project?.data.created_by_user?.id === profile?.id
    setIsProjectOwner(isProjectOwner)
  }, [project?.data.created_by_user?.id, profile?.id])

  const columns: Column<TeamMembershipsTableData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => {
        const applicationData = data.row.original

        return <>{applicationData.name}</>
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer key={data.row.id}>
          <Button
            disabled={!isProjectOwner}
            type="button"
            typeSize="medium"
            title={
              isProjectOwner
                ? ''
                : 'Only the owner of the project can manage teams'
            }
            color={getColor('gray50')}
            icon="delete"
            buttonType={ButtonType.OutlinedAuxiliary}
            onClick={() => {
              setDeleteDialogData(data.row.original)
            }}
          >
            REMOVE
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  const onUnlinkTeam = () => {
    if (!deleteDialogData) return
    unlinkTeam(
      {
        environmentId: int(environmentId) as number,
        teamId: deleteDialogData.id,
      },
      () => {
        mutate()
        notifySuccess('Team membership removed')
        setDeleteDialogData(null)
      },
      (error) => {
        notifyError(error.message)
      }
    )
  }

  return (
    <>
      <DeleteDialog
        handleClose={() => setDeleteDialogData(null)}
        isOpen={!!deleteDialogData}
        onDelete={onUnlinkTeam}
        item={deleteDialogData}
      />
      <TableWrapper
        isLoading={isLoading}
        loadingTableCells={loadingTableCells.environment_teams}
        isEmpty={!teams?.data?.length}
        paginationData={{
          pageCount: teams?.pageCount || 0,
          paginationProps: pagination,
        }}
        emptyData={{
          image: EMPTY_APPLICATIONS,
        }}
      >
        <Table<any>
          columns={columns || []}
          data={teams?.data || []}
          hoverColor={getColor('lightEnvironment')}
        />
      </TableWrapper>
    </>
  )
}

export default TeamMembership
