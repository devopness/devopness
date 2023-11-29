import React, { Fragment, useMemo, useState } from 'react'
import type { Column, CellProps } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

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
import usePagination from 'src/hooks/usePagination'
import { useActionsByResourceType } from 'src/services/hooks/actionsByResource'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type DeploymentData = NonNullable<
  ReturnType<typeof useActionsByResourceType>['data']
>[number] & {
  duration?: Element
  actions?: Element
}

interface DeploymentsPageProps {
  applicationId: string
}

function DeploymentsSummary() {
  const { applicationId } = useParams<DeploymentsPageProps>()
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
      resourceType: 'applications',
      resourceId: int(applicationId),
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
          const deploy = data.row.original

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
        accessor: 'action_data',
        Header: 'source',
        Cell: (data) => {
          // TODO: In runtime, action_data can be null; update type or discover why
          //
          // e.g dev environment action #2483
          // this deployment/action has null actionData
          const actionData = data.row.original
            .action_data as SdkModels.ActionDeploymentData | null

          if (!isDefined(actionData)) return <Fragment>—</Fragment>

          const { deployment, commit } = actionData

          const sourceName = (
            [
              'tag',
              'branch',
            ] as unknown as TypeGuardReadonlyArray<'tag' | 'branch'>
          ).includes(deployment.source_type)
            ? deployment.source_ref
            : deployment.source_type

          return (
            <BranchAndHash
              toolTipKey={data.row.id}
              maxDisplayCharacters={8}
              commit={{
                ...commit,
                // TODO: remove this after dev environment is updated,
                // some applications may not have source_ref and
                // source_type fields
                branch: sourceName ?? '',
              }}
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
                navigate(path.join('actions', String(data.row.original.id)))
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
        hoverColor={getColor('tailwind.blue.75')}
      />
    </TableWrapper>
  )
}

export { DeploymentsSummary }
