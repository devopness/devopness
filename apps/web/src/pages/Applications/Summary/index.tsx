import React, { useCallback, useEffect, useState } from 'react'
import { Cell, Column } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import { useApplications } from 'src/app/redux/applications'

import CellWrapper from 'src/components/Table/CellWrapper'
import ListTable from 'src/components/Table'
import LoadingTable from 'src/components/Table/Loading'
import Tooltip from 'src/components/Tooltip'
import Button, { ButtonType } from 'src/components/Button'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import useLocation from 'src/hooks/useLocation'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { ActionsContainer, Link, WrapperCommit, BranchAndHash } from './styled'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface ApplicationTableData {
  id: number
  name: string
  programming_language: string
  framework: string
  stack: string
  repository?: string | null
  source_provider?: SdkModels.SourceProvider | null
  hasSslCertificates: boolean
  type: SdkModels.ApplicationType
  last_deployments?: {
    live: SdkModels.Deployment
  }
  actions?: any
}

interface ApplicationData extends SdkModels.Application {
  last_deployments?: {
    live: SdkModels.Deployment
  }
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
  const [tableData, setTableData] = useState<ApplicationTableData[]>([])
  const { navigate } = useLocation()
  const { applications } = useApplications()

  const basePath = `/projects/${projectId}/environments/${environmentId}`

  const handleTableData = useCallback(
    (applicationList: ApplicationData[]) => {
      const applicationTableData: ApplicationTableData[] = applicationList.map(
        (application: ApplicationData) => {
          const { last_deployments, ssl_certificates } = application

          let hasSslCertificates: boolean = false

          if (Array.isArray(ssl_certificates)) {
            hasSslCertificates = ssl_certificates.length > 0
          }

          return {
            id: application.id,
            name: application.name,
            programming_language: application.programming_language,
            framework: application.framework,
            stack: `${application.programming_language}/${application.framework}`,
            repository: application.repository,
            source_provider: application.source_provider,
            type: application.type,
            hasSslCertificates,
            last_deployments,
          }
        }
      )

      setTableData(applicationTableData)
    },
    [setTableData]
  )

  useEffect(() => {
    if (Array.isArray(applications.data)) {
      handleTableData(applications.data)
    }
  }, [applications.data])

  const columns: Column<ApplicationTableData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<ApplicationTableData>) => {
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
                    href={formatUrl(
                      applicationData.name,
                      applicationData.hasSslCertificates
                    )}
                    target="_blank"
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
      Cell: (data: Cell<ApplicationTableData>) => {
        const applicationData: ApplicationTableData = data.row.original
        const icon = applicationData.programming_language.toLowerCase()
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
      Cell: (data: Cell<ApplicationTableData>) => {
        const applicationData = data.row.original
        let icon: string | undefined

        if (applicationData.source_provider) {
          icon = applicationData.source_provider.provider.toLowerCase()
        }

        if (!(applicationData.repository && icon)) {
          return '—'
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
      Cell: (data: Cell<ApplicationTableData>) => {
        const applicationData = data.row.original
        const lastDeployments = applicationData.last_deployments

        if (!lastDeployments || !(lastDeployments && lastDeployments.live)) {
          return '—'
        }

        const liveDeployment = lastDeployments.live
        const commit = liveDeployment.commit
        const completedAt = liveDeployment.completed_at

        if (
          !(commit && completedAt) ||
          !(commit.url && commit.branch && commit.hash)
        ) {
          return '—'
        }

        const branch =
          commit.branch.length >= 25
            ? `${commit.branch.slice(0, 25)}...`
            : commit.branch
        const hash = commit.hash.slice(0, 8)

        const deployedAt = `Deployed at: ${formatDate(completedAt)}`

        return (
          <Tooltip key={data.row.id} title={deployedAt}>
            <Link href={commit.url} target="_blank">
              <WrapperCommit>
                <BranchAndHash withEllipsis>{branch}</BranchAndHash>
                <BranchAndHash>({hash})</BranchAndHash>
              </WrapperCommit>
            </Link>
          </Tooltip>
        )
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<ApplicationTableData>) => (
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
                `${basePath}/applications/${data.row.original.id}/deploy/`
              )
            }}
          >
            Deploy
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  return (
    <>
      {applications.loading && (
        <LoadingTable cells={loadingTableCells.applications} />
      )}
      {!applications.loading && applications.data && (
        <ListTable<ApplicationTableData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightApplications')}
          skeletonImage={EMPTY_APPLICATIONS}
        />
      )}
    </>
  )
}

export default ApplicationSummary
