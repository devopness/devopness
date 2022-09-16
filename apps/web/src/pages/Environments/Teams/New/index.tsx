import React, { useEffect, useState } from 'react'
import { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useProfile from 'src/services/hooks/profile'
import useProject from 'src/services/hooks/project'
import useTeams from 'src/services/hooks/teams'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface ApplicationTableData extends SdkModels.Application {
  stack: string
  hasSslCertificates: boolean
  actions?: any
}

const TeamMembership = ({ environmentId, projectId }: any) => {
  const { navigate } = useLocation()
  const { project } = useProject(projectId)
  const { profile } = useProfile(projectId)
  const [isProjectOwner, setIsProjectOwner] = useState(false)

  const { pagination, currentPage, setPageCount } = usePagination()
  const { data: teams, isLoading } = useBreadcrumbState(
    useTeams(environmentId, currentPage)
  )

  useEffect(() => {
    if (!project?.data || !profile) return
    const isProjectOwner = project?.data.created_by_user?.id === profile?.id
    setIsProjectOwner(true)
  }, [project?.data.created_by_user?.id, profile?.id])

  const columns: Column<ApplicationTableData>[] = [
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
        <Button
          type="button"
          typeSize="medium"
          color={getColor('gray50')}
          icon="delete"
          buttonType={ButtonType.OutlinedAuxiliary}
          onClick={() => {}}
        >
          REMOVE
        </Button>
      ),
    },
  ]

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.environment_teams}
      isEmpty={!teams?.data?.length}
      paginationData={{
        pageCount: teams?.data?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
    >
      <Table<any>
        columns={columns}
        data={teams?.data}
        hoverColor={getColor('lightEnvironment')}
      />
    </TableWrapper>
  )
}

export default TeamMembership
