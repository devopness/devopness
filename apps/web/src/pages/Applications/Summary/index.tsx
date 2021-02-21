import React, { useCallback, useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Cell, Column } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import { useApplications } from '../../../app/redux/applications'
import { useRepositories } from '../../../app/redux/repositories'
import { useSourceProviders } from '../../../redux/source-providers'

import CellWrapper from '../../../components/Table/CellWrapper'
import ListTable from '../../../components/Table'
import Tooltip from '../../../components/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { getColor } from '../../../helpers/theme'
import { getImageAssetURLFor } from '../../../helpers/assets'

import {
  ActionsContainer,
  Link,
  WrapperCommit,
  BranchAndHash
} from './styled'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface ApplicationTableData {
  id: number;
  name: string;
  programming_language: string;
  framework: string;
  stack: string;
  repository?: string | null;
  source_provider?: SdkModels.SourceProvider | null;
  hasSslCertificates: boolean;
  type: SdkModels.ApplicationType;
  commit: SdkModels.Commit;
  actions?: any;
}

interface Application extends SdkModels.Application {
  last_deployments?: {
    live: SdkModels.Deployment
  }
}

const ApplicationSummary = () => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<ApplicationTableData[]>([])

  const { resetOpenedRepository } = useRepositories()
  const { openedProvider } = useSourceProviders()
  const { applications, fetchApplications } = useApplications()

  const handleSortApplicationList = (unorderedApplicationList: Application[], order?: 'asc' | 'desc') => {
    const sortApplicationListAscending = unorderedApplicationList
      .sort((a, b) => {
        if (a.created_at && b.created_at) {
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        }
        return 0
      })

    return (order === 'desc')
      ? sortApplicationListAscending.reverse()
      : sortApplicationListAscending
  }

  const handleTableData = useCallback(() => {
    const applicationList: Application[] = applications.data

    const orderedApplicationList: Application[] = handleSortApplicationList(applicationList, 'asc')

    const tableListData: ApplicationTableData[] = orderedApplicationList.map((application: Application) => {
      const branch: string | undefined = application.last_deployments?.live?.commit?.branch
      const hash: string | undefined = application.last_deployments?.live?.commit?.hash
      const sslCertificates: number = application.ssl_certificates?.length || 0

      return {
        id: application.id,
        name: application.name,
        programming_language: application.programming_language,
        framework: application.framework,
        stack: `${application.programming_language}/${application.framework}`,
        repository: application.repository,
        source_provider: application.source_provider,
        hasSslCertificates: (sslCertificates > 0),
        type: application.type,
        commit: {
          // ...application.last_deployments?.live?.commit,
          branch: (branch && branch?.length >= 25) ? `${branch?.slice(0, 25)}...` : branch,
          hash: hash?.slice(0, 8)
        }
      }
    })

    setTableData(tableListData)
  }, [applications.data])

  const formatUrl = (value: string, hasSslCertificate: boolean) => {
    if (value.indexOf('https://') === -1 && value.indexOf('http://') === -1) {
      const protocol: string = hasSslCertificate ? 'https' : 'http'
      return `${protocol}://${value}`
    }

    return value
  }

  const columns: Column<ApplicationTableData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<ApplicationTableData>) => {
        const applicationData = data.row.original

        return (
          <CellWrapper
            icon='devices'
            iconBackgroundColor={getColor('applications')}
            value={
              <Tooltip title={applicationData.name} enableOnlyWithEllipsisPoints>
                {
                  (applicationData.type === SdkModels.ApplicationType.Web)
                    ? <Link href={formatUrl(applicationData.name, applicationData.hasSslCertificates)} target='_blank'>
                      {applicationData.name}
                    </Link>
                    : applicationData.name
                }
              </Tooltip>
            }
          />
        )
      }
    },
    {
      accessor: 'stack',
      Header: 'Stack',
      Cell: (data: Cell<ApplicationTableData>) => {
        const values: ApplicationTableData = data.row.original
        const icon = values.programming_language.toLowerCase()
        const value = `${values.programming_language}/${values.framework}`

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
      }
    },
    {
      accessor: 'repository',
      Header: 'Repository',
      Cell: (data: Cell<ApplicationTableData>) => {
        const values = data.row.original
        const icon: string | undefined = values.source_provider?.provider?.toLowerCase()

        return (
          <CellWrapper
            icon={icon}
            value={
              <Tooltip title={`${values.repository}`} enableOnlyWithEllipsisPoints>
                {values.repository}
              </Tooltip>
            }
          />
        )
      }
    },
    {
      accessor: 'commit',
      Header: 'Current Version',
      Cell: (data: Cell<ApplicationTableData>) => {
        const values = data.row.original

        if (!(values.commit?.branch && values.commit?.hash)) {
          return '—'
        }

        return (<Tooltip key={data.row.id} title={`${values?.commit?.message}`}>
          <Link href={values?.commit?.url} target='_blank'>
            <WrapperCommit>
              <BranchAndHash withEllipsis>{values?.commit.branch}</BranchAndHash>
              <BranchAndHash>({values?.commit.hash})</BranchAndHash>
            </WrapperCommit>
          </Link>
        </Tooltip>)
      }
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: ({ row }: Cell<ApplicationTableData>) => (
        <ActionsContainer key={row.id} >
          <Button
            type='button'
            typeSize={'medium'}
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${row.original.id}/`)}
          >
            Details
          </Button>
          <Button
            type='button'
            typeSize={'medium'}
            onClick={() => navigate(`${row.original.id}/deploy/`)}
          >
            Deploy
          </Button>
        </ActionsContainer>
      )
    },
  ]

  useEffect(() => {
    resetOpenedRepository()
  }, [openedProvider])

  useEffect(() => {
    if (applications.data) {
      handleTableData()
      setLoadData(false)
    }
  }, [applications.data])

  useEffect(() => {
    fetchApplications()
    setLoadData(true)
  }, [])

  return (
    <ListTable<ApplicationTableData>
      columns={columns}
      data={tableData}
      buttonLoadingEffect
      loading={loadData}
      hoverColor={getColor('lightApplications')}
      skeletonImage={EMPTY_APPLICATIONS}
    />
  )
}

export default ApplicationSummary
