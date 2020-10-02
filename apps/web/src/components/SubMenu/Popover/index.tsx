import React, { useState, useEffect, memo } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { MenuProps } from '../../../app/hooks/submenu'

import { useUI } from '../../../app/redux/ui'

import { useProjects } from '../../../app/redux/projects'
import { useDeployments } from '../../../app/redux/deployments'
import { useApplications } from '../../../app/redux/applications'
import { useEnvironments } from '../../../app/redux/environments'
import { useCronJobs } from '../../../app/redux/cron-jobs'
import { useSSHKeys } from '../../../app/redux/ssh-keys'
import { useDaemons } from '../../../app/redux/daemons'
import { useNetwork } from '../../../app/redux/network'
import { useProviders } from '../../../app/redux/providers'
import { useServices } from '../../../redux/services'

import DialogAddDeploymentBranch from '../../../app/components/Applications/DialogAddDeployment'
import DeleteDialog from '../../../app/components/core/DeleteDialog'

import { Container } from './styled'

interface PopoverProps {
  /**
   * menu of data to be worked on in the component
   * */
  menu: MenuProps;
}

interface RepositoryProps {
  branch: string;
  commit: {
    hash: string;
  }
}

const Popover = (props: PopoverProps) => {
  const [moduleData, setModuleData] = useState<any>({})

  const {
    ui,
    setAppDeployDialog,
    setDeleteDialog
  } = useUI()
  const { openedProject } = useProjects()
  const {
    addDeployment,
    fetchDeploymentsByAppId,
    appDeployments
  } = useDeployments()
  const {
    applications,
    openedApplication,
    deleteApplication,
    resetOpenedApplication,
    fetchApplications
  } = useApplications()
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
  const {
    fetchProviders,
    deleteProviderById,
    providers,
    openedProvider,
    resetProviderData,
  } = useProviders()
  const {
    openedService,
    services,
    deleteServiceById,
    resetServicesData,
  } = useServices()

  const onDeploy = (repository: RepositoryProps) => {
    const data: SdkModels.DeploymentCreate = {
      type: SdkModels.DeploymentType.Deploy,
      branch: repository.branch,
      hash: repository.commit.hash
    }

    addDeployment(data, openedApplication.id)
    fetchDeploymentsByAppId()
    setAppDeployDialog(false)
  }

  const closeDeployDialog = () => {
    setAppDeployDialog(false)
  }

  const handleDelete = () => {
    switch (props.menu?.module) {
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
      case 'provider':
        deleteProviderById(moduleData?.id)
        break
      case 'applications':
        deleteApplication(moduleData?.id)
        break
      case 'services':
        deleteServiceById(moduleData?.id)
    }

    setDeleteDialog(false)
  }

  const closeDeleteDialog = () => {
    setDeleteDialog(false)
  }

  useEffect(() => {
    switch (props.menu?.module) {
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
      case 'provider':
        openedProvider?.data && setModuleData({ name: openedProvider.data.provider, ...openedProvider.data })
        break
      case 'applications':
        setModuleData(openedApplication)
        break
      case 'services':
        setModuleData(openedService.data)
        break
    }
  }, [
    openedEnvironment.data,
    openedCronJob.data,
    openedSSHKey.data,
    openedDaemons.data,
    openedNetworkRule.data,
    openedProvider.data,
    openedApplication,
    openedService.data,
  ])

  useEffect(() => {
    switch (props.menu?.module) {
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
      case 'provider':
        if (providers.success) {
          resetProviderData()
          fetchProviders()
          navigate(`/profile/source-providers/`)
        }
        break
      case 'applications':
        if (applications.success) {
          resetOpenedApplication()
          fetchApplications()
          navigate(`/projects/${openedProject?.id}/applications/`)
        }
        break
      case 'services':
        if (services.success) {
          resetServicesData()
          navigate(`/projects/${openedProject?.id}/services/`)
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
    providers.error,
    providers.success,
    applications.error,
    applications.success,
    services.error,
    services.success,
  ])

  useEffect(() => {
    if (appDeployments.success && appDeployments.loading === false) {
      navigate(`/projects/${openedProject?.id}/applications/${openedApplication?.id}/deployments/`)
    }
  }, [appDeployments.error, appDeployments.success])

  return (
    <Container>
      <DialogAddDeploymentBranch
        handleClose={closeDeployDialog}
        modalIsVisible={ui.appDeployDialog}
        onConfirmClick={onDeploy}
      />

      <DeleteDialog
        label={props.menu?.label}
        handleClose={closeDeleteDialog}
        isOpen={ui.deleteDialogOpen}
        onDelete={handleDelete}
        item={moduleData}
      />
    </Container>
  )
}

export default memo(Popover)
