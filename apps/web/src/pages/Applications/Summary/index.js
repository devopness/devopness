import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'
import { useRepositories } from 'app/redux/repositories'
import { useProviders } from 'app/redux/providers'

import empty_applications from 'assets/images/applications_module.svg'

import Button from '../../../components/Buttons'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import Tooltip from 'app/components/core/Tooltip'
import DialogAddDeploymentBranch from 'app/components/Applications/DialogAddDeployment'

import { getColor } from 'app/helpers/theme'

import { ActionsContainer } from './styled'

const ApplicationSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState([])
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

  const handleOpenDeployDialog = (id) => {
    setDeployDialog(true)
    selectApplication(id)
  }

  const handleCloseDeployDialog = () => {
    setDeployDialog(false)
  }

  const onDeploy = (repositoryInfo) => {
    const data = {
      'type': 'deploy',
      'branch': repositoryInfo.branch,
      'hash': repositoryInfo.commit.hash
    }
    addDeployment(data, openedApplication.id)
    navigate(`${openedApplication.id}/`)
    fetchDeploymentsByAppId()
  }

  const setTooltipOfText = value => (<Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>)

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data => <FirstCell color={getColor('applications')} icon={'devices'} value={setTooltipOfText(data.value)} />
    },
    {
      accessor: 'programming_language',
      Header: 'Stack',
      Cell: data => <FirstCell icon={data.value.toLowerCase()} value={setTooltipOfText(data.value)} />
    },
    {
      accessor: 'repository',
      Header: 'Repository',
      Cell: data => {
        const values = data.row.original
        return <FirstCell icon={values?.source_provider.provider.toLowerCase()} value={setTooltipOfText(data.value)} />
      }
    },
    {
      accessor: 'action',
      Header: '',
      Cell: data => actions(data)
    },
  ]

  const actions = data => {
    const { row } = data
    return (
      <ActionsContainer key={row.id} >
        <Button
          typeSize={'medium'}
          buttonType='outlinedSecondary'
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>

        <Button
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
    setTableData(applications.data)
    setLoadData(false)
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
        data={tableData || []}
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
