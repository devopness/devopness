import React, { memo, useEffect, useState } from 'react'

import { Container } from './styled'
import DeleteDialog from '../../app/components/core/DeleteDialog'
import { useApplications } from '../../app/redux/applications'
import { useCronJobs } from '../../redux/cron-jobs'
import { useDaemons } from '../../app/redux/daemons'
import { useEnvironments } from '../../redux/environments'
import { useNetwork } from '../../redux/network'
import { useProjects } from '../../app/redux/projects'
import { useSSHKeys } from '../../app/redux/ssh-keys'
import { useSSL } from '../../app/redux/ssl'
import { useServices } from '../../redux/services'
import { useSourceProviders } from '../../redux/source-providers'
import { useUI } from '../../app/redux/ui'
import { useVariables } from '../../redux/variables'
import { useCloudProviders } from 'src/redux/cloud-providers'
import { useConfigFiles } from 'src/redux/configuration-files'

import useLocation from 'src/hooks/useLocation'

export interface DeleteDialogProps {
  /** Module name */
  module: string
  /** Label to confirm action in dialog box */
  label?: string
}

interface DeleteDialogUtilsProps {
  /**
   * Dialog box setting to remove records
   * */
  deleteDialog: DeleteDialogProps
}

const DeleteDialogUtils = ({ deleteDialog }: DeleteDialogUtilsProps) => {
  const [moduleData, setModuleData] = useState<any>({})
  const { navigate } = useLocation()
  const { ui, setDeleteDialog } = useUI()
  const { openedProject } = useProjects()
  const {
    credentials,
    openedCredential,
    deleteCredentialById,
    resetCredentialData,
  } = useCloudProviders()
  const {
    applications,
    openedApplication,
    deleteApplication,
    resetApplicationsData,
  } = useApplications()
  const { environments, openedEnvironment, deleteEnvironmentById } =
    useEnvironments()
  const { cronJobs, openedCronJob, deleteCronJobs, resetCronJobData } =
    useCronJobs()
  const { deleteSSHKeys, sshKeys, openedSSHKey, resetSSHKeysData } =
    useSSHKeys()
  const { daemons, openedDaemon, deleteDaemon, resetDaemonsData } = useDaemons()
  const { deleteNetworkRule, network, openedNetworkRule, resetNetworkData } =
    useNetwork()
  const {
    fetchProviders,
    deleteProviderById,
    providers,
    openedProvider,
    resetOpenedProviderData,
  } = useSourceProviders()
  const { openedService, services, deleteServiceById, resetServicesData } =
    useServices()
  const { deleteSSL, ssl, resetSSLData } = useSSL()
  const { variables, openedVariable, deleteVariable } = useVariables()
  const { configFiles, openedConfigFile, deleteConfigFile } = useConfigFiles()

  const handleDelete = () => {
    switch (deleteDialog.module) {
      case 'environments':
        deleteEnvironmentById(moduleData.id)
        break
      case 'cronjobs':
        deleteCronJobs(moduleData.id)
        break
      case 'sshkeys':
        deleteSSHKeys(moduleData.id)
        break
      case 'daemons':
        deleteDaemon(moduleData.id)
        break
      case 'network':
        deleteNetworkRule(moduleData.id)
        break
      case 'source-providers':
        deleteProviderById(moduleData.id)
        break
      case 'cloud-providers':
        deleteCredentialById(moduleData.id)
        break
      case 'applications':
        deleteApplication(moduleData.id)
        break
      case 'services':
        deleteServiceById(moduleData.id)
        break
      case 'ssl_certificates':
        deleteSSL(moduleData.ssl_certificates?.[0].id)
        break
      case 'configuration-files':
        deleteConfigFile(moduleData.id)
        break
      case 'variables':
        deleteVariable(moduleData.id)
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
        setModuleData(openedDaemon.data)
        break
      case 'network':
        setModuleData(openedNetworkRule.data)
        break
      case 'source-providers':
        if (openedProvider.data) {
          setModuleData({
            name: openedProvider.data.provider,
            ...openedProvider.data,
          })
        }
        break
      case 'cloud-providers':
        setModuleData(openedCredential.data)
        break
      case 'applications':
        setModuleData(openedApplication.data)
        break
      case 'services':
        setModuleData(openedService.data)
        break
      case 'configuration-files':
        if (openedConfigFile.data) {
          setModuleData({
            name: openedConfigFile.data.key,
            ...openedConfigFile.data,
          })
        }
        break
      case 'variables':
        if (openedVariable.data) {
          setModuleData({
            name: openedVariable.data.key,
            ...openedVariable.data,
          })
        }
        break
    }
  }, [
    openedEnvironment.data,
    openedCronJob.data,
    openedSSHKey.data,
    openedDaemon.data,
    openedNetworkRule.data,
    openedProvider.data,
    openedApplication.data,
    openedService.data,
    openedVariable.data,
    openedConfigFile.data,
  ])

  useEffect(() => {
    switch (deleteDialog.module) {
      case 'environments':
        if (environments.success && openedProject.data) {
          navigate(`/projects/${openedProject.data.id}/environments/`)
        }
        break
      case 'cronjobs':
        if (cronJobs.success && cronJobs.actionId) {
          resetCronJobData()
          navigate(`/actions/${cronJobs.actionId}/`)
        }
        break
      case 'sshkeys':
        if (sshKeys.success && sshKeys.actionId) {
          resetSSHKeysData()
          navigate(`/actions/${sshKeys.actionId}/`)
        }
        break
      case 'daemons':
        if (daemons.success && daemons.actionId) {
          resetDaemonsData()
          navigate(`/actions/${daemons.actionId}/`)
        }
        break
      case 'network':
        if (network.success && network.actionId) {
          resetNetworkData()
          navigate(`/actions/${network.actionId}/`)
        }
        break
      case 'source-providers':
        if (providers.success) {
          resetOpenedProviderData()
          fetchProviders()
          navigate(`/profile/source-providers/`)
        }
        break
      case 'cloud-providers':
        if (credentials.success) {
          resetCredentialData()
          navigate(`/profile/cloud-providers/`)
        }
        break
      case 'applications':
        if (applications.success && applications.actionId) {
          resetApplicationsData()
          navigate(`/actions/${applications.actionId}/`)
        }
        break
      case 'services':
        if (services.success && services.actionId) {
          resetServicesData()
          navigate(`/actions/${services.actionId}/`)
        }
        break
      case 'ssl_certificates':
        if (services.success) {
          resetSSLData()
          navigate(
            `/projects/${openedProject.data.id}/applications/${openedApplication.data.id}/ssl/`
          )
        }
        break
      case 'configuration-files':
        if (configFiles.success && openedEnvironment.data) {
          navigate(
            `/projects/${openedProject.data.id}/environments/${openedEnvironment.data.id}/applications/${openedApplication.data.id}/files/`
          )
        }
        break
      case 'variables':
        if (variables.success && openedEnvironment.data) {
          navigate(
            `/projects/${openedProject.data.id}/environments/${openedEnvironment.data.id}/applications/${openedApplication.data.id}/variables/`
          )
        }
        break
    }
  }, [
    environments.success,
    cronJobs.success,
    sshKeys.success,
    daemons.success,
    network.success,
    providers.success,
    applications.success,
    services.success,
    ssl.success,
    configFiles.success,
    variables.success,
    credentials.error,
    credentials.success,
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
