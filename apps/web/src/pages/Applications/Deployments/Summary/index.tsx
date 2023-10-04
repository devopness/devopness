import React, { Fragment, useEffect, useMemo, useState } from 'react'
import type { Column, CellProps } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import BranchAndHash from 'src/components/BranchAndHash'
import Button from 'src/components/Button'
import Status from 'src/components/Status'
import Table from 'src/components/Table'
import TimerCounter from 'src/components/TimerCounter'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useResourcesByActionType from 'src/services/hooks/resourcesByActionType'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import { formatDateTime } from 'src/utils/timeFormatters'
const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface DeploymentData extends SdkModels.Action {
  duration?: Element
  actions?: Element
  commit?: SdkModels.Commit
}

interface DeploymentsProps {
  applicationId: string
}

function Deployments({ applicationId }: DeploymentsProps) {
  const [
    tableData,
    setTableData,
  ] = useState<DeploymentData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { applicationDeployments, isLoading } = useBreadcrumbState(
    useResourcesByActionType(
      'application',
      parseInt(applicationId),
      currentPage
    )
  )

  useEffect(() => {
    setPageCount(applicationDeployments?.pageCount)
  }, [
    applicationDeployments?.pageCount,
  ])

  const handleSortDeploymentList = (
    unorderedDeploymentList: DeploymentData[],
    order?: 'asc' | 'desc'
  ) => {
    const sortDeploymentListAscending = unorderedDeploymentList.sort((a, b) => {
      if (a.created_at && b.created_at) {
        return (
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        )
      }
      return 0
    })

    return order === 'desc'
      ? sortDeploymentListAscending.reverse()
      : sortDeploymentListAscending
  }

  const handleTableData = (deploymentList: DeploymentData[]) => {
    const orderedDeploymentList = handleSortDeploymentList(
      deploymentList,
      'desc'
    )

    const tableListData = orderedDeploymentList.map((deploy) => {
      const branch = deploy.action_data?.commit?.branch
      const hash = deploy.action_data?.commit?.hash

      return {
        ...deploy,
        commit: {
          ...deploy.commit,
          branch:
            branch && branch?.length >= 25
              ? `${branch?.slice(0, 25)}...`
              : branch,
          hash: hash?.slice(0, 8),
        },
      } as DeploymentData
    })

    setTableData(tableListData)
  }

  const counterComponent = (data: CellProps<DeploymentData>) => {
    const deploy = data.row.original

    const { Failed, Pending, Completed } = SdkModels.ActionStatus
    const resetTimer = [
      Pending,
    ].includes(deploy.status)
    const stopTimer = [
      Failed,
      Completed,
    ].includes(deploy.status)

    return (
      <TimerCounter
        key={deploy.id}
        timerStartDate={deploy.started_at}
        timerFinalDate={deploy.completed_at}
        resetTimer={resetTimer}
        stopTimer={stopTimer}
      />
    )
  }

  const columns = useMemo<Column<DeploymentData>[]>(
    () => [
      {
        accessor: 'status',
        Header: 'Status',
        Cell: (data) => {
          const deploy: SdkModels.Action = data.row.original
          return deploy.status ? (
            <Status
              status={deploy.status}
              statusHumanReadable={deploy.status_human_readable}
            />
          ) : (
            <Fragment>—</Fragment>
          )
        },
      },
      {
        accessor: 'created_at',
        Header: 'Start Time',
        Cell: (data) => {
          const createAtTooltip = `${formatDateTime(data.value)} (by ${
            data.row.original.triggered_from?.name
          })`
          return (
            <Tooltip
              title={createAtTooltip}
              enableOnlyWithEllipsisPoints
            >
              {createAtTooltip}
            </Tooltip>
          )
        },
      },
      {
        accessor: 'duration',
        Header: 'Duration',
        Cell: (data) => counterComponent(data),
      },
      {
        accessor: 'commit',
        Header: 'Branch',
        Cell: (data) => {
          const commit = data.row.original.action_data?.commit

          if (commit?.message && commit.branch && commit.hash) {
            return (
              <BranchAndHash
                toolTipKey={data.row.id}
                maxDisplayCharacters={8}
                commit={commit}
              />
            )
          }

          return <Fragment>—</Fragment>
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
              onClick={() => {
                if (data.row.original.id) {
                  navigate(`/actions/${data.row.original.id}/`)
                }
              }}
            >
              LOGS
            </Button>
          </ActionsContainer>
        ),
      },
    ],
    [
      applicationDeployments?.data,
    ]
  )

  useEffect(() => {
    if (Array.isArray(applicationDeployments?.data)) {
      handleTableData(applicationDeployments?.data)
    }
  }, [
    applicationDeployments?.data,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.application_deployments}
      isEmpty={!applicationDeployments?.data?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
      paginationData={{
        pageCount: applicationDeployments?.pageCount,
        paginationProps: pagination,
      }}
    >
      <Table<DeploymentData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default Deployments
