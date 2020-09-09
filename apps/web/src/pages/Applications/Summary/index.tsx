import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { useApplications } from '../../../app/redux/applications'
import { useDeployments } from '../../../app/redux/deployments'
import { useRepositories } from '../../../app/redux/repositories'
import { useProviders } from '../../../app/redux/providers'

import empty_applications from 'assets/images/applications_module.svg'

import DialogAddDeploymentBranch from '../../../app/components/Applications/DialogAddDeployment'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../app/components/core/ListTable'
import Tooltip from '../../../app/components/core/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { getColor } from '../../../app/helpers/theme'

import { ActionsContainer, Link } from './styled'

interface Application {
  id: number;
  name: string;
  programming_language: string;
  repository?: string | null;
  source_provider?: SdkModels.SourceProvider | null;
  last_deployments?: SdkModels.ApplicationLastDeployments;
  branchCommit: string | null;
}

const ApplicationSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState<Application[]>([])
  const [deployDialogOpen, setDeployDialog] = useState(false)

  const { resetOpenedRepository } = useRepositories()
  const { openedProvider } = useProviders()
  const {
    addDeployment,
    fetchDeploymentsByAppId,
    resetAppDeployments,
    appDeployments
  } = useDeployments()
  const {
    applications,
    openedApplication,
    fetchApplications,
    selectApplication,
  } = useApplications()

  const handleOpenDeployDialog = (id: number) => {
    setDeployDialog(true)
    selectApplication(id)
  }

  const handleCloseDeployDialog = () => {
    setDeployDialog(false)
  }

  const handleSortApplicationList = (unorderedApplicationList: SdkModels.Application[], order?: 'asc' | 'desc') => {
    const sortApplicationListAscending = unorderedApplicationList
      .sort((a, b) => {
        if (a.created_at && b.created_at) {
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        }
        return 0
      })

      return (order === 'desc') ? sortApplicationListAscending.reverse() : sortApplicationListAscending
  }

  const handleTableData = () => {
    const applicationList: SdkModels.Application[] = applications.data

    const orderedApplicationList = handleSortApplicationList(applicationList, 'asc')

    const tableListData = orderedApplicationList.map((application) => {
      const branch = application.last_deployments?.live?.commit?.branch
      const hash = application.last_deployments?.live?.commit?.hash

      const branchCommit = (branch && hash) ? `${branch} (${hash?.slice(0, 8)})` : null

      return {
        id: application.id,
        name: application.name,
        programming_language: application.programming_language,
        repository: application.repository,
        source_provider: application.source_provider,
        last_deployments: application.last_deployments,
        branchCommit
      }
    })

    setTableData(tableListData)
  }

  const handleColumnWithIcon = ({ color, icon, value }: Record<string, any>) => (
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
        >{value}</Tooltip>
      }
    />
  )

  const onDeploy = ({ branch, commit }: Record<string, any>) => {
    const data = { type: 'deploy', hash: commit.hash, branch }

    addDeployment(data, openedApplication.id)
    fetchDeploymentsByAppId()
    navigate(`${openedApplication.id}/`)
  }

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: any) => {
        const columnWithIconData = {
          color: getColor('applications'),
          icon: 'devices',
          value: data.value
        }

        return handleColumnWithIcon(columnWithIconData)
      }
    },
    {
      accessor: 'programming_language',
      Header: 'Stack',
      Cell: (data: any) => {
        const columnWithIconData = {
          icon: data.value.toLowerCase(),
          value: data.value
        }

        return handleColumnWithIcon(columnWithIconData)
      }
    },
    {
      accessor: 'repository',
      Header: 'Repository',
      Cell: (data: any) => {
        const values = data.row.original

        const columnWithIconData = {
          icon: values?.source_provider.provider.toLowerCase(),
          value: data.value
        }

        return handleColumnWithIcon(columnWithIconData)
      }
    },
    {
      accessor: 'branchCommit',
      Header: 'Current Version',
      Cell: (data: any) => {
        const values = data.row.original

        if (!values.branchCommit) {
          return '-'
        }

        return (<Tooltip
          key={data.row.id}
          styles={null}
          disabled={false}
          simpleText={false}
          onlyWithEllipsisPoints={false}
          title={values?.last_deployments?.live?.commit?.message}
        >
          <Link
            href={values?.last_deployments?.live?.commit?.url}
            target='_blank'
          >
            {values.branchCommit}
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
          onClick={() => handleOpenDeployDialog(row.original.id)}
        >
          Deploy
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    resetAppDeployments()
  }, [appDeployments])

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
    <>
      <DialogAddDeploymentBranch
        handleClose={handleCloseDeployDialog}
        modalIsVisible={deployDialogOpen}
        onConfirmClick={onDeploy}
      />

      <ListTable
        columns={columns}
        data={tableData}
        buttons
        loading={loadData}
        color={getColor('applications')}
        hoverColor={getColor('lightApplications')}
        skeletonImage={empty_applications}
      />
    </>
  )
}

export default ApplicationSummary
