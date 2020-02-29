import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'
import Loader from 'app/components/core/Loader'

import { useAuth } from 'app/redux/auth'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'
import { useProcesses } from 'app/redux/processes'
import { useServers } from 'app/redux/servers'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useDeployments } from 'app/redux/deployments'
import { useActions } from 'app/redux/actions'
import { useTasks } from 'app/redux/tasks'

// TODO re-enable fetch profile providers and repos for Github insertion
const PrivatePage = ({
  path,
  authPath,
  children,
  ...restProps
}) => {
  const [sshPrevAction, setSshPrevAction] = useState(0)
  const [isUpdated, setIsUpdate] = useState(false)
  const { isLogged } = useAuth()
  const profile = useProfile()
  const projects = useProjects()
  const sshKeys = useSSHKeys()
  const deployments = useDeployments()
  const actions = useActions()
  const servers = useServers()
<<<<<<< HEAD
  const tasks = useTasks()
=======
  const processes = useProcesses()
>>>>>>> FIX: update call for fetchProcessesById

  if (!isLogged) {
    navigate(authPath)
  }

  const updateResources = () => {
    profile.fetchProfile()
    // profile.fetchProviders()
    // profile.fetchRepositories()
    projects.fetchProjectsList()
    !actions.isPooling && actions.startPolling()
    setIsUpdate(true)
  }

  !isUpdated && updateResources()
  useEffect(() => {
    updateResources()
    return actions.stopPolling
  }, [])

  useEffect(() => {
    if (projects.openedProject.id) {
      sshKeys.fetchSSHKeys()
      deployments.fetchDeployments()
      const params = new URLSearchParams(restProps.location.search)
      const provider = params.get('provider')
      const code = params.get('code')
      provider && code && profile.linkSocialProvider(provider, code)
      servers.fetchServersByProjectId(projects.openedProject.id)
      projects.fetchApplicationsList(projects.openedProject.id)
<<<<<<< HEAD
      tasks.fetchTasksByProjectId(projects.openedProject.id)
=======
      processes.fetchProcessesByProjectId(projects.openedProject.id)
>>>>>>> FIX: update call for fetchProcessesById
    }
  }, [projects.openedProject.id])

  // Update onboarding state when profile data arrives
  useEffect(() => {
    profile.profile.data && profile.profile.data.id &&
      profile.checkOnboardingFinished()
  }, [profile.profile.data])

  // Update sshKeys list when new keys are added
  useEffect(() => {
    const sshPendingActions = actions.getPendingFilteredActions('sshkey')
    if (sshPendingActions && sshPendingActions.length < sshPrevAction) {
      sshKeys.fetchSSHKeys()
    }
    setSshPrevAction(sshPendingActions.length)
  }, [actions.actions])

  const isLoading = (
    projects.loading.projectsList ||
    // profile.repositories.loading ||
    // profile.providers.loading ||
    profile.profile.loading ||
    (projects.openedProject.id && projects.loading.projectApplication) ||
    servers.serversList.loading ||
    projects.loading.projectApplication ||
    processes.loading
  )

  if (isLoading) {
    return <Loader />
  }

  return (
    <PrivatePageTemplate {...restProps} >
      {children}
    </PrivatePageTemplate>
  )
}

PrivatePage.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
  ]).isRequired,
  authPath: PropTypes.string,
  path: PropTypes.string,
}

PrivatePage.defaultProps = {
  authPath: '/login',
}

export default PrivatePage
