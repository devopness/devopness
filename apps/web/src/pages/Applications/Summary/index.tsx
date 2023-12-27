import React, { useState } from 'react'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Link from 'src/components/Link'
import { SourceAndHash } from 'src/components/SourceAndHash'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { EMPTY_CONTENT } from 'src/constants/content'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useApplications } from 'src/services/hooks/applications'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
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
                    to={formatUrl(applicationData.domain_name)}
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
          return <CellWrapper value={EMPTY_CONTENT} />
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
        const lastLiveDeployment = data.row.original.last_deployments?.live

        if (!isDefined(lastLiveDeployment)) {
          return <CellWrapper value={EMPTY_CONTENT} />
        }

        if (
          !isDefined(
            /** TODO: Remove this type override (as Type) after SDK type is updated on DVN-13169
             * @see {@link https://devopness.atlassian.net/browse/DVN-13169/|DVN-13169}
             */
            lastLiveDeployment.action_data as SdkModels.ActionDeploymentData | null
          )
        ) {
          return <CellWrapper value={EMPTY_CONTENT} />
        }

        return (
          <SourceAndHash
            {...lastLiveDeployment.action_data}
            tooltipOptions={{
              title: isDefined(lastLiveDeployment.completed_at)
                ? `Deployed at: ${formatDateTime(
                    lastLiveDeployment.completed_at
                  )}`
                : undefined,
            }}
            maxDisplayCharacters={8}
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
