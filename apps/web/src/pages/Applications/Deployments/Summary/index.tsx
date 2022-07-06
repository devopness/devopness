import React, { useEffect, useMemo, useState } from 'react'
import { Column, Cell } from 'react-table'
import moment from 'moment'
import { SdkModels } from '@devopness/sdk-js'

import Button from 'src/components/Button'
import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import TimerCounter from 'src/components/TimerCounter'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import usePagination from 'src/hooks/usePagination'
import useLocation from 'src/hooks/useLocation'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

import {
  ActionsContainer,
  StatusContent,
  IconContent,
  Link,
  WrapperCommit,
  BranchAndHash,
} from './styled'
import useResourcesByActionType from 'src/services/hooks/resourcesByActionType'
const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface DeploymentData extends SdkModels.Action {
  duration?: any
  actions?: any
  commit?: SdkModels.Commit
}

const Deployments = ({ applicationId }: any) => {
  const [tableData, setTableData] = useState<DeploymentData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { applicationDeployments, isLoading } = useBreadcrumbState(
    useResourcesByActionType('application', applicationId, SdkModels.ActionType.Deploy, currentPage)
  )

  useEffect(() => {
    setPageCount(applicationDeployments?.pageCount)
  }, [applicationDeployments?.pageCount])

  const getStatusColor = (statusName: string) => {
    const statusList = [
      {
        icon: 'checkCircle',
        status: 'completed',
        label: 'Success',
        color: 'success50',
      },
      { icon: 'error', status: 'failed', label: 'Failed', color: 'failed50' },
      { icon: 'snooze', status: 'pending', label: 'Waiting', color: 'gray50' },
      {
        icon: 'lens',
        status: 'in-progress',
        label: 'In progress',
        color: 'progress50',
      },
    ]

    const [statusObject] = statusList.filter(
      ({ status }) => status === statusName
    )

    return statusObject
  }

  const handleFormatData = (date: string) =>
    moment(date).format('DD MMM YYYY, HH:mm a')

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
      const branch = deploy.commit?.branch
      const hash = deploy.commit?.hash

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
      }
    })

    setTableData(tableListData)
  }

  const counterComponent = (data: Cell<DeploymentData>) => {
    const deploy = data.row.original

    const { Failed, Pending, Completed } = SdkModels.ActionStatus
    const resetTimer = [Pending].includes(deploy.status)
    const stopTimer = [Failed, Completed].includes(deploy.status)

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
        Cell: (data: Cell<DeploymentData>) => {
          const deploy: SdkModels.Action = data.row.original
          if (deploy.status) {
            const { icon, label, color } = getStatusColor(deploy.status)

            return (
              <StatusContent key={deploy.id}>
                <IconContent color={color}>{iconLoader(icon, 13)}</IconContent>
                <span>{label}</span>
              </StatusContent>
            )
          }
          return '—'
        },
      },
      {
        accessor: 'created_at',
        Header: 'Start Time',
        Cell: (data: Cell<DeploymentData>) => {
          const createAtTooltip = `${handleFormatData(data.value)} (by ${data.row.original.triggered_from?.name
          })`
          return (
            <Tooltip title={createAtTooltip} enableOnlyWithEllipsisPoints>
              {createAtTooltip}
            </Tooltip>
          )
        },
      },
      {
        accessor: 'duration',
        Header: 'Duration',
        Cell: (data: Cell<DeploymentData>) => counterComponent(data),
      },
      {
        accessor: 'commit',
        Header: 'Branch',
        Cell: (data: Cell<DeploymentData>) => {
          const commit = data.row.original.action_data?.commit

          if (commit?.message && commit.branch && commit.hash) {
            return (
              <Tooltip key={data.row.id} title={<>{commit.message}</>}>
                <Link href={commit.url} target="_blank">
                  <WrapperCommit>
                    <BranchAndHash withEllipsis>{commit.branch}</BranchAndHash>
                    <BranchAndHash>({commit.hash})</BranchAndHash>
                  </WrapperCommit>
                </Link>
              </Tooltip>
            )
          }
          return '—'
        },
      },
      {
        accessor: 'actions',
        Header: '',
        Cell: (data: Cell<DeploymentData>) => (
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
    [applicationDeployments?.data]
  )

  useEffect(() => {
    if (Array.isArray(applicationDeployments?.data)) {
      handleTableData(applicationDeployments?.data)
    }
  }, [applicationDeployments?.data])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.application_deploymnets}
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
