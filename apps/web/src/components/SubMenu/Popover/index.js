import React, { useState, useEffect } from 'react'
import Popover from '@material-ui/core/Popover'
import { navigate } from '@reach/router'
import PropTypes from 'prop-types'

import { useUI } from 'app/redux/ui'

import { useProjects } from 'app/redux/projects'
import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'
import { useEnvironments } from 'app/redux/environments'
import { useCronJobs } from 'app/redux/cron-jobs'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useDaemons } from 'app/redux/daemons'
import { useNetwork } from 'app/redux/network'

import DialogAddDeploymentBranch from 'app/components/Applications/DialogAddDeployment'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Container, MenuContainer, MenuOption } from './styled'

const HeaderControls = ({ menu }) => {
  const [moduleData, setModuleData] = useState({})

  const {
    ui,
    setAppDeployDialog,
    setAnchorEditApp,
    setDeleteDialog
  } = useUI()
  const { openedProject } = useProjects()
  const { addDeployment, fetchDeploymentsByAppId } = useDeployments()
  const { openedApplication } = useApplications()
  const {
    environments,
    openedEnvironment,
    deleteEnvironmentById,
    resetEnvironmentData,
    fetchEnvironmentsByProjectId
  } = useEnvironments()
  const {
    cronJobs,
    openedCronJob,
    deleteCronJobs,
    resetCronJobData,
    fetchCronJobsByProjectId
  } = useCronJobs()
  const {
    fetchSSHKeysByProjectId,
    deleteSSHKeys,
    sshKeys,
    openedSSHKey,
    resetSSHKeysData,
  } = useSSHKeys()
  const {
    daemons,
    openedDaemons,
    fetchDaemonsByProjectId,
    deleteDaemons,
    resetDaemonsData,
  } = useDaemons()
  const {
    fetchNetworkRulesByProjectId,
    deleteNetworkRule,
    network,
    openedNetworkRule,
    resetNetworkData,
  } = useNetwork()

  const open = Boolean(ui.anchorEditApp)

  const onDeploy = (repositoryInfo) => {
    const data = {
      'type': 'deploy',
      'branch': repositoryInfo.branch,
      'hash': repositoryInfo.commit.hash
    }
    addDeployment(data, openedApplication.id)
    fetchDeploymentsByAppId()
    setAppDeployDialog(false)
  }

  const closeDeployDialog = () => {
    setAppDeployDialog(false)
  }

  const handleDelete = () => {
    switch (menu.module) {
      case 'environments':
        deleteEnvironmentById(moduleData?.id)
        break
      case 'cronjobs':
        deleteCronJobs(moduleData?.id)
        break
      case 'sshkeys':
        deleteSSHKeys(moduleData?.id)
        break
      case 'daemons':
        deleteDaemons(moduleData?.id)
        break
      case 'network':
        deleteNetworkRule(moduleData?.id)
        break
    }

    setDeleteDialog(false)
  }

  const closeDeleteDialog = () => {
    setDeleteDialog(false)
  }

  const id = open ? 'simple-popover' : undefined

  const handleClose = () => {
    setAnchorEditApp(null)
  }

  useEffect(() => {
    switch (menu.module) {
      case 'environments':
        setModuleData(openedEnvironment.data)
        break
      case 'cronjobs':
        setModuleData(openedCronJob.data)
        break
      case 'sshkeys':
        setModuleData(openedSSHKey.data)
        break
      case 'daemons':
        setModuleData(openedDaemons.data)
        break
      case 'network':
        setModuleData(openedNetworkRule.data)
        break
    }
  }, [
    openedEnvironment.data,
    openedCronJob.data,
    openedSSHKey.data,
    openedDaemons.data,
    openedNetworkRule.data
  ])

  useEffect(() => {
    switch (menu.module) {
      case 'environments':
        if (environments.success) {
          resetEnvironmentData()
          fetchEnvironmentsByProjectId()
          navigate(`/projects/${openedProject?.id}/environments/`)
        }
        break
      case 'cronjobs':
        if (cronJobs.success) {
          resetCronJobData()
          fetchCronJobsByProjectId()
          navigate(`/projects/${openedProject?.id}/cronjobs/`)
        }
        break
      case 'sshkeys':
        if (sshKeys.success) {
          resetSSHKeysData()
          fetchSSHKeysByProjectId()
          navigate(`/projects/${openedProject?.id}/ssh-keys/`)
        }
        break
      case 'daemons':
        if (daemons.success) {
          resetDaemonsData()
          fetchDaemonsByProjectId()
          navigate(`/projects/${openedProject?.id}/daemons/`)
        }
        break
      case 'network':
        if (network.success) {
          resetNetworkData()
          fetchNetworkRulesByProjectId()
          navigate(`/projects/${openedProject?.id}/network/`)
        }
        break
    }
  }, [
    environments.error,
    environments.success,
    cronJobs.error,
    cronJobs.success,
    sshKeys.error,
    sshKeys.success,
    daemons.error,
    daemons.success,
    network.error,
    network.success,
  ])

  return (
    <>
      <Container>
        <Popover
          id={id}
          open={open}
          anchorEl={ui.anchorEditApp}
          onClose={handleClose}
          PaperProps={{
            style: {
              backgroundColor: '#0000',
              boxShadow: 'none',
            }
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center',
          }}
        >
          <MenuContainer>

            <MenuOption
              onClick={() => {
                setAnchorEditApp(null)
                navigate('edit/')
              }}
              small
            >
              General Settings
            </MenuOption>
            <MenuOption
              small
              onClick={() => {
                setAnchorEditApp(null)
                navigate('deploy-settings/')
              }}
            >
              Deploy Settings
            </MenuOption>
          </MenuContainer>
        </Popover>

        <DialogAddDeploymentBranch
          handleClose={closeDeployDialog}
          modalIsVisible={ui.appDeployDialog}
          onConfirmClick={onDeploy}
        />

        <DeleteDialog
          hearderTitle={menu?.hearderDeleteTitle}
          label={menu?.label}
          handleClose={closeDeleteDialog}
          isOpen={ui.deleteDialogOpen}
          onDelete={handleDelete}
          item={moduleData || []}
        />

      </Container>
    </>
  )
}

HeaderControls.propTypes = {
  menu: PropTypes.object,
}

export default HeaderControls
