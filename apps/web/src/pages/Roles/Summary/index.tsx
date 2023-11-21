import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import Button, { ButtonType } from '../../../components/Button'
import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { getColor } from '../../../helpers/theme'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useRoles from 'src/services/hooks/roles'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

const EMPTY_ROLES = getImageAssetURLFor('empty-teams.svg')

interface RoleData extends SdkModels.Role {
  actions?: any
}

interface RoleProps extends RouteComponentProps {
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

function Role({ uri, path, projectId }: RoleProps) {
  const [
    tableData,
    setTableData,
  ] = useState<RoleData[]>([])
  const { navigate } = useLocation()
  const { pagination, setPageCount } = usePagination()
  const { roles, isLoading } = useBreadcrumbState(useRoles(parseInt(projectId)))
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

  const columns: Column<RoleData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <CellWrapper
          icon="filledCheck"
          iconBackgroundColor={getColor('tailwind.cyan.450')}
          value={setTooltipOfText(data.row.original.name)}
        />
      ),
    },
    {
      accessor: 'description',
      Header: 'Description',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.purple.500')}
          value={setTooltipOfText(data.row.original.description as string)}
        />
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
            onClick={() => navigate(`${uri}${path}${data.row.original.id}/`)}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(roles?.data) && roles?.data !== undefined) {
      setTableData(roles?.data)
    }
  }, [
    roles?.data,
  ])

  useEffect(() => {
    if (roles?.pageCount) {
      setPageCount(roles?.pageCount)
    }
  }, [
    roles?.pageCount,
    setPageCount,
  ])

  return (
    <TableWrapper
      isLoading={isLoading || isLoadingProfile || isLoadingProject}
      loadingTableCells={loadingTableCells.roles}
      isEmpty={!tableData?.length}
      paginationData={{
        pageCount: roles?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_ROLES,
      }}
    >
      <Table<RoleData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightRoles')}
      />
    </TableWrapper>
  )
}

export default Role
