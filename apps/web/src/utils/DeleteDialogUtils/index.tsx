import React, { memo, useEffect, useState } from 'react'

import { SdkExceptions, SdkModels } from '@devopness/sdk-js'

import DeleteDialog from '../../app/components/core/DeleteDialog'
import { useApplications } from '../../app/redux/applications'
import { useDaemons } from '../../app/redux/daemons'
import { useProjects } from '../../app/redux/projects'
import { useSSHKeys } from '../../app/redux/ssh-keys'
import { useSSL } from '../../app/redux/ssl'
import { useUI } from '../../app/redux/ui'
import { useCronJobs } from '../../redux/cron-jobs'
import { useEnvironments } from '../../redux/environments'
import { useNetwork } from '../../redux/network'
import { useServices } from '../../redux/services'
import int from '../int'
import { Container } from './styled'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useConfigFiles } from 'src/redux/configuration-files'
import { useRoutes } from 'src/redux/routes'
import useCredential from 'src/services/hooks/credential'
import useRole from 'src/services/hooks/role'
import useSourceProvider from 'src/services/hooks/sourceProvider'
import useTeam from 'src/services/hooks/team'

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
  const { notifySuccess, notifyError } = useNotifications()

  const {
    routes: { params },
  } = useRoutes()
  const { ui, setDeleteDialog } = useUI()
  const { openedProject } = useProjects()
  const { credential, modify: modifyCredential } = useCredential(
    int(params?.credentialId)
  )
  const { team, remove: removeTeam } = useTeam(
    params?.teamId ? Number(params?.teamId) : undefined
  )
  const { sourceProvider, modify: modifySourceProvider } = useSourceProvider(
    int(params?.sourceProviderId)
  )
  const {
    role,
    remove: removeRole,
    mutate: mutateRole,
  } = useRole(params?.roleId ? Number(params.roleId) : undefined)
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
  const { openedService, services, deleteServiceById, resetServicesData } =
    useServices()
  const { deleteSSL, ssl, resetSSLData } = useSSL()
  const { configFiles, openedConfigFile, deleteConfigFile } = useConfigFiles()

  const handleDelete = async () => {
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
      case 'network-rules':
        deleteNetworkRule(moduleData.id)
        break
      case 'source-providers':
        try {
          await modifySourceProvider.delete(int(moduleData.id), () => {
            notifySuccess('Source Provider successfully deleted')
            navigate('/profile/source-providers/')
          })
        } catch (e) {
          const error = e as SdkExceptions.ApiError<SdkModels.SourceProvider>
          notifyError(error.message)
        }

        break
      case 'cloud-providers':
        modifyCredential.delete(int(moduleData.id), () => {
          notifySuccess(
            'Your  cloud provider credential was successfully removed from devopness'
          )
          navigate(`/profile/cloud-providers/`)
        })
        break
      case 'teams':
        removeTeam(Number(moduleData.id), () => {
          notifySuccess('Team removed')
          navigate(`/projects/${params?.projectId}/teams/`)
        })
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
      case 'roles':
        removeRole(
          Number(moduleData.id),
          () => {
            mutateRole()
            notifySuccess('Role removed')
            navigate(`/projects/${params?.projectId}/roles/`)
          },
          (error: any) => {
            notifyError(error.message)
          }
        )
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
      case 'network-rules':
        setModuleData(openedNetworkRule.data)
        break
      case 'source-providers':
        if (sourceProvider) {
          setModuleData({
            name: sourceProvider.provider,
            ...sourceProvider,
          })
        }
        break
      case 'cloud-providers':
        setModuleData(credential)
        break
      case 'teams':
        if (team) {
          setModuleData(team.data)
        }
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
      case 'roles':
        if (role) {
          setModuleData({
            name: role.data.name,
            ...role.data,
          })
        }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedEnvironment.data,
    openedCronJob.data,
    openedSSHKey.data,
    openedDaemon.data,
    openedNetworkRule.data,
    openedApplication.data,
    openedService.data,
    openedConfigFile.data,
    credential,
    team,
    sourceProvider,
    role,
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
      case 'network-rules':
        if (network.success && network.actionId) {
          resetNetworkData()
          navigate(`/actions/${network.actionId}/`)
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    environments.success,
    cronJobs.success,
    sshKeys.success,
    daemons.success,
    network.success,
    applications.success,
    services.success,
    ssl.success,
    configFiles.success,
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
