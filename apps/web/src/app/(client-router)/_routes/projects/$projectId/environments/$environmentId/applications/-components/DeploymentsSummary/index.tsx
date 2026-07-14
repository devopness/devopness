import path from 'path'
import { Fragment, useMemo, useState } from 'react'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { SdkModels } from '@devopness/sdk-js'
import {
  Button,
  Status,
  TimerCounter,
  Tooltip,
  ViewDetailsContent,
} from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import type { CellProps, Column } from 'react-table'
import TableWrapper from 'src/common/TableWrapper'
import NavigationLink from 'src/components/NavigationLink'
import Table from 'src/components/Table'
import loadingTableCells from 'src/constants/loadingTableCells'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useActionsByResourceType } from 'src/services/hooks/actionsByResource'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime, formatDurationTime } from 'src/utils/timeFormatters'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type DeploymentData = NonNullable<
  ReturnType<typeof useActionsByResourceType>['data']
>[number] & {
  duration?: Element
  actions?: Element
}

function DeploymentsSummary() {
  const { applicationId, environmentId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/deployments/',
  })
  const [
    tableData,
    setTableData,
  ] = useState<DeploymentData[]>([])
  const navigate = useNavigate()

  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    pageCount,
    data: deployments,
    isLoading,
  } = useBreadcrumbState(
    useActionsByResourceType({
      resourceTypePlural: 'applications',
      resourceId: int(applicationId),
      environmentId: int(environmentId),
      page: currentPage,
      options: {
        onSuccess: (data) => {
          setPageCount(data.pageCount)

          const descendingOrderedDeploymentList = data.data
            .sort(
              (a, b) =>
                new Date(a.created_at).getTime() -
                new Date(b.created_at).getTime()
            )
            .reverse()

          setTableData(descendingOrderedDeploymentList)
        },
      },
    })
  )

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
        shouldResetTimer={resetTimer}
        shouldStopTimer={stopTimer}
        formatDurationTime={formatDurationTime}
        formatDateTime={formatDateTime}
      />
    )
  }

  const columns = useMemo<Column<DeploymentData>[]>(
    () => [
      {
        accessor: 'status',
        Header: 'Status',
        Cell: (data) => {
          const deploy = data.row.original

          return deploy.status ? (
            <Status
              status={deploy.status}
              statusHumanReadable={deploy.status_human_readable}
              statusReasonHumanReadable={deploy.status_reason_human_readable}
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
        accessor: 'action_data',
        Header: 'source',
        Cell: (data) => {
          const { label: _, ...props } = resourceDataToDetails.current_version({
            last_deployments: {
              live: {
                action_data: data.row.original.action_data,
              },
            },
          } as any)

          return (
            <ViewDetailsContent
              navigationComponent={NavigationLink}
              {...props}
            />
          )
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
              onClick={() =>
                navigate({
                  to: path.join('/', 'actions', String(data.row.original.id)),
                })
              }
            >
              LOGS
            </Button>
          </ActionsContainer>
        ),
      },
    ],
    [
      navigate,
    ]
  )

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.application_deployments}
      isEmpty={!deployments?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
      paginationData={{
        pageCount: pageCount ?? 0,
        paginationProps: pagination,
      }}
    >
      <Table<DeploymentData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('purple.250')}
      />
    </TableWrapper>
  )
}

export { DeploymentsSummary }
