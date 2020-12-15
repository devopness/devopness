import React, { useState, useEffect, memo } from 'react'
import { navigate } from '@reach/router'

import { useUI } from '../../app/redux/ui'
import { useProjects } from '../../app/redux/projects'
import { useApplications } from '../../app/redux/applications'
import { useEnvironments } from '../../redux/environments'
import { useCronJobs } from '../../app/redux/cron-jobs'
import { useSSHKeys } from '../../app/redux/ssh-keys'
import { useDaemons } from '../../app/redux/daemons'
import { useNetwork } from '../../redux/network'
import { useSourceProviders } from '../../redux/source-providers'
import { useServices } from '../../redux/services'
import { useSSL } from '../../app/redux/ssl'
import { useVariables } from '../../redux/variables'

import DeleteDialog from '../../app/components/core/DeleteDialog'

import { Container } from './styled'

export interface DeleteDialogProps {
  /** Module name */
  module: string;
  /** Label to confirm action in dialog box */
  label?: string;
};

interface DeleteDialogUtilsProps {
  /**
   * Dialog box setting to remove records
   * */
  deleteDialog: DeleteDialogProps;
}

const DeleteDialogUtils = ({ deleteDialog }: DeleteDialogUtilsProps) => {
  const [moduleData, setModuleData] = useState<any>({})

  const { ui, setDeleteDialog } = useUI()
  const { openedProject } = useProjects()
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
    deleteDaemon,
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
    resetOpenedProviderData,
  } = useSourceProviders()
  const {
    openedService,
    services,
    deleteServiceById,
    resetServicesData,
  } = useServices()
  const {
    deleteSSL,
    ssl,
    openedSSL,
    resetSSLData
  } = useSSL()
  const {
    variables,
    openedVariable,
    resetOpenedVariableData,
    deleteVariable,
  } = useVariables()

  const handleDelete = () => {
    switch (deleteDialog.module) {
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
        deleteDaemon(moduleData?.id)
        break
      case 'network':
        deleteNetworkRule(moduleData?.id)
        break
      case 'source-providers':
        deleteProviderById(moduleData?.id)
        break
      case 'applications':
        deleteApplication(moduleData?.id)
        break
      case 'services':
        deleteServiceById(moduleData?.id)
        break
      case 'ssl_certificates':
        deleteSSL(moduleData?.ssl_certificates?.[0].id)
        break
      case 'variables':
        deleteVariable(moduleData?.id)
        break
    }

    setDeleteDialog(false)
  }

  const closeDeleteDialog = () => {
    setDeleteDialog(false)
  }

  useEffect(() => {
    switch (deleteDialog.module) {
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
      case 'source-providers':
        openedProvider?.data && setModuleData({ name: openedProvider.data.provider, ...openedProvider.data })
        break
      case 'applications':
        setModuleData(openedApplication.data)
        break
      case 'services':
        setModuleData(openedService.data)
        break
      case 'variables':
        setModuleData({ name: openedVariable.data?.key, ...openedVariable.data })
        break
    }
  }, [
    openedEnvironment.data,
    openedCronJob.data,
    openedSSHKey.data,
    openedDaemons.data,
    openedNetworkRule.data,
    openedProvider.data,
    openedApplication.data,
    openedService.data,
    openedVariable.data
  ])

  useEffect(() => {
    switch (deleteDialog.module) {
      case 'environments':
        if (environments.success) {
          resetEnvironmentData()
          fetchEnvironmentsByProjectId()
          navigate(`/projects/${openedProject.data?.id}/environments/`)
        }
        break
      case 'cronjobs':
        if (cronJobs.success) {
          resetCronJobData()
          fetchCronJobsByProjectId()
          navigate(`/projects/${openedProject.data?.id}/cronjobs/`)
        }
        break
      case 'sshkeys':
        if (sshKeys.success) {
          resetSSHKeysData()
          fetchSSHKeysByProjectId()
          navigate(`/projects/${openedProject.data?.id}/ssh-keys/`)
        }
        break
      case 'daemons':
        if (daemons.success) {
          resetDaemonsData()
          fetchDaemonsByProjectId()
          navigate(`/projects/${openedProject.data?.id}/daemons/`)
        }
        break
      case 'network':
        if (network.success) {
          resetNetworkData()
          fetchNetworkRulesByProjectId()
          navigate(`/projects/${openedProject.data?.id}/network/`)
        }
        break
      case 'source-providers':
        if (providers.success) {
          resetOpenedProviderData()
          fetchProviders()
          navigate(`/profile/source-providers/`)
        }
        break
      case 'applications':
        if (applications.success) {
          resetOpenedApplication()
          fetchApplications()
          navigate(`/projects/${openedProject.data?.id}/applications/`)
        }
        break
      case 'services':
        if (services.success) {
          resetServicesData()
          navigate(`/projects/${openedProject.data?.id}/services/`)
        }
        break
      case 'ssl_certificates':
        if (services.success) {
          resetSSLData()
          navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/ssl/`)
        }
        break
      case 'variables':
        if (variables.success) {
          resetOpenedVariableData()
          navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data?.id}/variables/`)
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
    ssl.error,
    ssl.success,
    variables.error,
    variables.success,
  ])

  return (
    <Container>
      <DeleteDialog
        label={deleteDialog.label}
        handleClose={closeDeleteDialog}
        isOpen={ui.deleteDialogOpen}
        onDelete={handleDelete}
        item={moduleData}
      />
    </Container>
  )
}

export default memo(DeleteDialogUtils)
