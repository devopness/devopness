import React, { useMemo, useState } from 'react'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import BranchAndHash from 'src/components/BranchAndHash'
import Button, { ButtonType } from 'src/components/Button'
import Link from 'src/components/Link'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useApplications } from 'src/services/hooks/applications'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

type ApplicationTableData = NonNullable<
  ReturnType<typeof useApplications>['data']
>[number] & {
  stack: string
  actions?: any
}

interface ApplicationPageProps {
  projectId: string
  environmentId: string
}

const formatUrl = (value: string) => {
  if (value.indexOf('https://') === -1 && value.indexOf('http://') === -1) {
    return `http://${value}`
  }

  return value
}

function ApplicationSummary() {
  const { projectId, environmentId } = useParams<ApplicationPageProps>()
  const [
    tableData,
    setTableData,
  ] = useState<ApplicationTableData[]>([])
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const { pageCount, isLoading } = useBreadcrumbState(
    useApplications(int(environmentId), currentPage, {
      onSuccess: (data) => {
        setPageCount(data.pageCount)
        const tableData = data.data.map((application) => {
          const { programming_language, framework } = application

          return {
            ...application,
            stack: `${programming_language}/${framework}`,
          }
        })

        setTableData(tableData)
      },
    })
  )

  const basePath = path.join(
    '/projects',
    projectId,
    'environments',
    environmentId
  )

  const columns: Column<ApplicationTableData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => {
        const applicationData = data.row.original

        return (
          <CellWrapper
            icon="devices"
            iconBackgroundColor={getColor('tailwind.purple.500')}
            value={
              <Tooltip
                title={applicationData.name}
                enableOnlyWithEllipsisPoints
              >
                {applicationData.type === SdkModels.ApplicationType.Web ? (
                  <Link
                    target="_blank"
                    isExternalUrl
                    to={formatUrl(applicationData.name)}
                  >
                    {applicationData.name}
                  </Link>
                ) : (
                  applicationData.name
                )}
              </Tooltip>
            }
          />
        )
      },
    },
    {
      accessor: 'stack',
      Header: 'Stack',
      Cell: (data) => {
        const applicationData: ApplicationTableData = data.row.original
        const icon =
          applicationData.programming_language.toLowerCase() as IconType
        const value = `${applicationData.programming_language}/${applicationData.framework}`

        return (
          <CellWrapper
            icon={icon}
            value={
              <Tooltip
                title={value}
                enableOnlyWithEllipsisPoints
              >
                {value}
              </Tooltip>
            }
          />
        )
      },
    },
    {
      accessor: 'repository',
      Header: 'Repository',
      Cell: (data) => {
        const applicationData = data.row.original
        let icon: IconType | undefined

        if (applicationData.source_provider) {
          icon =
            applicationData.source_provider.provider.toLowerCase() as IconType
        }

        if (!(applicationData.repository && icon)) {
          return <CellWrapper value={'-'} />
        }

        return (
          <CellWrapper
            icon={icon}
            value={
              <Tooltip
                title={applicationData.repository}
                enableOnlyWithEllipsisPoints
              >
                {applicationData.repository}
              </Tooltip>
            }
          />
        )
      },
    },
    {
      accessor: 'last_deployments',
      Header: 'current version',
      Cell: (data) => {
        const lastDeployments = data.row.original.last_deployments

        if (!isDefined(lastDeployments) || !isDefined(lastDeployments.live)) {
          return <CellWrapper value={'-'} />
        }

        const { completed_at: completedAt, action_data: liveDeploymentAction } =
          lastDeployments.live

        if (!isDefined(liveDeploymentAction)) {
          return <CellWrapper value={'-'} />
        }

        const { commit, deployment: liveDeployment } = liveDeploymentAction

        if (!isDefined(commit) || !isDefined(liveDeployment)) {
          return <CellWrapper value={'-'} />
        }

        const sourceName = (
          [
            'tag',
            'branch',
          ] as unknown as TypeGuardReadonlyArray<'tag' | 'branch'>
        ).includes(liveDeployment.source_type)
          ? liveDeployment.source_ref
          : liveDeployment.source_type

        return (
          <BranchAndHash
            toolTipKey={data.row.id}
            toolTipTitle={
              isDefined(completedAt)
                ? `Deployed at: ${formatDateTime(completedAt)}`
                : undefined
            }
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
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => {
              navigate(
                path.join(
                  basePath,
                  'applications',
                  String(data.row.original.id)
                )
              )
            }}
          >
            details
          </Button>
          <Button
            type="button"
            typeSize="medium"
            onClick={() => {
              navigate(
                path.join(
                  basePath,
                  'applications',
                  String(data.row.original.id),
                  'run-pipeline'
                )
              )
            }}
          >
            deploy
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.applications}
      isEmpty={!tableData?.length}
      paginationData={{
        pageCount,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
    >
      <Table<ApplicationTableData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('tailwind.blue.75')}
      />
    </TableWrapper>
  )
}

export { ApplicationSummary }
