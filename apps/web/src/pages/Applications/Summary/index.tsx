import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import { ActionsContainer } from './styled'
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
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useApplications from 'src/services/hooks/applications'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface ApplicationTableData extends SdkModels.Application {
  stack: string
  hasSslCertificates: boolean
  actions?: any
}

interface ApplicationProps {
  projectId: number
  environmentId: number
}

const formatDate = (dateToFormat: string) => {
  return moment.utc(dateToFormat).local().format('MMMM DD, YYYY, HH:mm:ss')
}

const formatUrl = (value: string, hasSslCertificate: boolean) => {
  if (value.indexOf('https://') === -1 && value.indexOf('http://') === -1) {
    const protocol: string = hasSslCertificate ? 'https' : 'http'
    return `${protocol}://${value}`
  }

  return value
}

const ApplicationSummary = ({ projectId, environmentId }: ApplicationProps) => {
  const [
    tableData,
    setTableData,
  ] = useState<ApplicationTableData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()

  const { applications, isLoading } = useBreadcrumbState(
    useApplications(environmentId, currentPage)
  )

  const basePath = `/projects/${projectId}/environments/${environmentId}`

  const handleTableData = (applications: SdkModels.Application[]) => {
    const tableData: ApplicationTableData[] = applications?.map(
      (application) => {
        const { ssl_certificates, programming_language, framework } =
          application

        const hasSslCertificates = Array.isArray(ssl_certificates)
          ? ssl_certificates.length > 0
          : false

        return {
          ...application,
          stack: `${programming_language}/${framework}`,
          hasSslCertificates,
        }
      }
    )

    setTableData(tableData)
  }

  useEffect(() => {
    if (applications?.pageCount) {
      setPageCount(applications?.pageCount)
    }
  }, [
    setPageCount,
    applications?.pageCount,
  ])

  useEffect(() => {
    if (Array.isArray(applications?.data)) {
      handleTableData(applications?.data)
    }
  }, [
    applications?.data,
  ])

  const columns: Column<ApplicationTableData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => {
        const applicationData = data.row.original

        return (
          <CellWrapper
            icon="devices"
            iconBackgroundColor={getColor('applications')}
            value={
              <Tooltip
                title={applicationData.name}
                enableOnlyWithEllipsisPoints
              >
                {applicationData.type === SdkModels.ApplicationType.Web ? (
                  <Link
                    target="_blank"
                    isExternalUrl
                    to={formatUrl(
                      applicationData.name,
                      applicationData.hasSslCertificates
                    )}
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
              <Tooltip title={value} enableOnlyWithEllipsisPoints>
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
      Header: 'Current Version',
      Cell: (data) => {
        const applicationData = data.row.original
        const lastDeployments = applicationData.last_deployments

        if (!lastDeployments || !(lastDeployments && lastDeployments.live)) {
          return <CellWrapper value={'-'} />
        }

        const liveDeployment = lastDeployments.live
        const commit = liveDeployment.action_data?.commit
        const completedAt = liveDeployment.completed_at

        if (
          !(commit && completedAt) ||
          !(commit.url && commit.branch && commit.hash)
        ) {
          return <CellWrapper value={'-'} />
        }

        const deployedAt = `Deployed at: ${formatDate(completedAt)}`

        return (
          <BranchAndHash
            toolTipKey={data.row.id}
            toolTipTitle={deployedAt}
            maxDisplayCharacters={8}
            commit={commit}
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
              navigate(`${basePath}/applications/${data.row.original.id}/`)
            }}
          >
            Details
          </Button>
          <Button
            type="button"
            typeSize="medium"
            onClick={() => {
              navigate(
                `${basePath}/applications/${data.row.original.id}/run-pipeline/`
              )
            }}
          >
            RUN PIPELINE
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
        pageCount: applications?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
    >
      <Table<ApplicationTableData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default ApplicationSummary
