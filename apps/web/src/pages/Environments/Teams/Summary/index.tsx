import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeamsByEnvironment from 'src/services/hooks/teamsByEnvironment'
import {
  ActionsContainer,
  ActionButtonWrapper,
} from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface ApplicationTableData extends Pick<SdkModels.Application, 'name'> {
  actions: JSX.Element
  role: Element
}

interface TeamMembershipProps extends RouteComponentProps {
  environmentId: string
  projectId: string
}

function TeamMembership({
  environmentId,
  projectId,
  uri,
  path,
}: TeamMembershipProps) {
  const { data: project } = useProject(int(projectId))
  const { profile } = useProfile()
  const { navigate } = useLocation()
  const [
    isProjectOwner,
    setIsProjectOwner,
  ] = useState(false)
  const [
    tableData,
    setTableData,
  ] = useState<ApplicationTableData[]>([])
  const { pagination, currentPage, setPageCount } = usePagination()
  const { data: teams, isLoading } = useBreadcrumbState(
    useTeamsByEnvironment(int(environmentId), currentPage)
  )

  useEffect(() => {
    if (teams?.pageCount) {
      setPageCount(teams?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    teams?.pageCount,
  ])

  useEffect(() => {
    // remover any quando o sdk for atualizado passando a existir o campo role
    const value = teams?.data.map((data: any) => ({
      name: data.name,
      id: data.id,
      role: data.role.name,
      actions: (
        <ActionsContainer key={data.id}>
          <ConditionalWrapper
            condition={!isProjectOwner}
            wrapper={(children) => (
              <Tooltip title="Only the owner of the project can manage team memberships">
                <ActionButtonWrapper>{children}</ActionButtonWrapper>
              </Tooltip>
            )}
          >
            <Button
              disabled={!isProjectOwner}
              type="button"
              typeSize="medium"
              color={getColor('gray50')}
              icon="delete"
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => navigate(`${uri}${path}${data.id}/remove`)}
              noPointerEvents
            >
              REMOVE
            </Button>
          </ConditionalWrapper>
        </ActionsContainer>
      ),
    }))
    setTableData(value || [])
  }, [
    teams,
    isProjectOwner,
    navigate,
    path,
    uri,
  ])

  useEffect(() => {
    if (!project || !profile) setIsProjectOwner(false)
    const isProjectOwnerVar = project?.created_by_user?.id === profile?.id
    setIsProjectOwner(isProjectOwnerVar)
  }, [
    project,
    profile,
    setIsProjectOwner,
  ])
  const columns: Column<ApplicationTableData>[] = [
    {
      accessor: 'name',
      Header: 'Teams',
      Cell: (data) => {
        const applicationData = data.row.original

        return (
          <CellWrapper
            icon="mdGroup"
            iconBackgroundColor={getColor('teams')}
            value={applicationData.name}
          />
        )
      },
    },
    {
      accessor: 'role',
      Header: 'Roles',
      Cell: (data) => {
        const applicationData = data.row.original

        return <>{applicationData.role}</>
      },
    },
    {
      accessor: 'actions',
      Header: '',
    },
  ]

  return (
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
        data={tableData}
        hoverColor={getColor('lightEnvironment')}
      />
    </TableWrapper>
  )
}

export default TeamMembership
