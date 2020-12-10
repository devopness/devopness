import React, { useCallback, useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useApplications } from '../../../app/redux/applications'
import { useRepositories } from '../../../app/redux/repositories'
import { useSourceProviders } from '../../../redux/source-providers'

import empty_applications from 'assets/images/applications_module.svg'

import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../app/components/core/ListTable'
import Tooltip from '../../../app/components/core/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { getColor } from '../../../app/helpers/theme'

import {
  ActionsContainer,
  Link,
  WrapperCommit,
  BranchAndHash
} from './styled'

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
}

const ApplicationSummary = () => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<ApplicationTableData[]>([])

  const { resetOpenedRepository } = useRepositories()
  const { openedProvider } = useSourceProviders()
  const { applications, fetchApplications } = useApplications()

  const handleSortApplicationList = (unorderedApplicationList: SdkModels.Application[], order?: 'asc' | 'desc') => {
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
    const applicationList: SdkModels.Application[] = applications.data

    const orderedApplicationList: SdkModels.Application[] = handleSortApplicationList(applicationList, 'asc')

    const tableListData: ApplicationTableData[] = orderedApplicationList.map((application: SdkModels.Application) => {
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
          ...application.last_deployments?.live?.commit,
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

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: any) => {
        const applicationData: ApplicationTableData = data.row.original
        const color: string = getColor('applications')
        const icon: string = 'devices'
        const value: string = applicationData.name

        return (
          <FirstCell
            color={color}
            icon={icon}
            value={
              <Tooltip
                styles={null}
                disabled={false}
                simpleText={false}
                title={value}
                onlyWithEllipsisPoints
              >
                {
                  (applicationData.type === SdkModels.ApplicationType.Web)
                    ? <Link
                      href={formatUrl(value, applicationData.hasSslCertificates)}
                      target='_blank'
                    >
                      {value}
                    </Link>
                    : value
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
      Cell: (data: any) => {
        const values: ApplicationTableData = data.row.original
        const icon = values.programming_language.toLowerCase()
        const value = `${values.programming_language}/${values.framework}`

        return (
          <FirstCell
            icon={icon}
            value={
              <Tooltip
                styles={null}
                disabled={false}
                simpleText={false}
                title={value}
                onlyWithEllipsisPoints
              >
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
      Cell: (data: any) => {
        const values: ApplicationTableData = data.row.original
        const icon: string | undefined = values.source_provider?.provider?.toLowerCase()

        return (
          <FirstCell
            icon={icon}
            value={
              <Tooltip
                styles={null}
                disabled={false}
                simpleText={false}
                title={values.repository}
                onlyWithEllipsisPoints
              >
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
      Cell: (data: any) => {
        const values: ApplicationTableData = data.row.original

        if (!(values.commit?.branch && values.commit?.hash)) {
          return '-'
        }

        return (<Tooltip
          key={data.row.id}
          styles={null}
          disabled={false}
          simpleText={false}
          onlyWithEllipsisPoints={false}
          title={values?.commit?.message}
        >
          <Link
            href={values?.commit?.url}
            target='_blank'
          >
            <WrapperCommit>
              <BranchAndHash withEllipsis>{values?.commit.branch}</BranchAndHash>
              <BranchAndHash>({values?.commit.hash})</BranchAndHash>
            </WrapperCommit>
          </Link>
        </Tooltip>)
      }
    },
    {
      accessor: 'action',
      Header: '',
      Cell: (data: any) => actions(data)
    },
  ]

  const actions = (data: any) => {
    const { row } = data
    return (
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
  }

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
    <ListTable
      columns={columns}
      data={tableData}
      buttons
      loading={loadData}
      color={getColor('applications')}
      hoverColor={getColor('lightApplications')}
      skeletonImage={empty_applications}
    />
  )
}

export default ApplicationSummary
