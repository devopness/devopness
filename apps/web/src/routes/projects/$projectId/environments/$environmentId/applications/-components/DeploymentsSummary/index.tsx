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
  ActionsContainer,
  Table,
  type TableColumn,
  type TableCellProps,
} from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import loadingTableCells from 'src/constants/loadingTableCells'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useActionsByResourceType } from 'src/services/hooks/actionsByResource'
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
  const [tableData, setTableData] = useState<DeploymentData[]>([])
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

  const counterComponent = (data: TableCellProps<DeploymentData>) => {
    const deploy = data.row.original

    const { Failed, Pending, Completed } = SdkModels.ActionStatus
    const resetTimerStatuses: SdkModels.ActionStatus[] = [Pending]
    const stopTimerStatuses: SdkModels.ActionStatus[] = [Failed, Completed]
    const resetTimer = resetTimerStatuses.includes(deploy.status)
    const stopTimer = stopTimerStatuses.includes(deploy.status)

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

  const columns = useMemo<TableColumn<DeploymentData>[]>(
    () => [
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (data) => {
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
        accessorKey: 'created_at',
        header: 'Start Time',
        cell: (data) => {
          const createAtTooltip = `${formatDateTime(data.getValue() as string)} (by ${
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
        accessorKey: 'duration',
        header: 'Duration',
        cell: (data) => counterComponent(data),
      },
      {
        accessorKey: 'action_data',
        header: 'source',
        cell: (data) => {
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
        accessorKey: 'actions',
        header: '',
        cell: (data) => (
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
    [navigate]
  )

  return (
    <Table<DeploymentData>
      columns={columns}
      data={tableData}
      hoverColor={getColor('purple.250')}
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
    />
  )
}

export { DeploymentsSummary }
