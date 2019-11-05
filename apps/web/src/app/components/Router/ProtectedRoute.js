import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'
import Onboarding from 'app/components/Onboarding'
import Loader from 'app/components/core/Loader'
import ErrorBoundary from 'app/components/core/ErrorBoundary'

import { useAuth } from 'app/redux/auth'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useDeployments } from 'app/redux/deployments'
import { useActions } from 'app/redux/actions'

const ProtectedRoute = ({
  path,
  authPath,
  ...restProps
}) => {
  const [ sshPrevAction, setSshPrevAction ] = useState(0)
  const { isLogged, logout } = useAuth()
  const profile = useProfile()
  const projects = useProjects()
  const sshKeys = useSSHKeys()
  const deployments = useDeployments()
  const actions = useActions()
  const servers = useServers()

  if (!isLogged) {
    return <Redirect to={authPath} />
  }

  useEffect(() => {
    profile.fetchProfile()
    profile.fetchProviders()
    profile.fetchRepositories()
    projects.fetchProjectsList()
    servers.fetchServers()
    actions.startPolling()
  }, [])

  useEffect(() => {
    if (projects.openedProject.id) {
      sshKeys.fetchSSHKeys()
      deployments.fetchDeployments()
      const params = new URLSearchParams(restProps.location.search)
      const provider = params.get('provider')
      const code = params.get('code')
      provider && code && profile.linkSocialProvider(provider, code)
      projects.fetchApplicationsList(projects.openedProject.id)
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

  // Update deployments list when new keys are added
  useEffect(() => {
    const deploymentsPendingActions = actions.getPendingFilteredActions('deployment')
    if (deploymentsPendingActions && deploymentsPendingActions.length) {
      deployments.fetchDeployments()
    }
  }, [actions.actions])

  const isLoading = (
    projects.loading.projectsList ||
    profile.repositories.loading ||
    profile.providers.loading ||
    profile.profile.loading ||
    (projects.openedProject.id && projects.loading.projectApplication)
  )

  if (isLoading) {
    return <Loader />
  }

  return (
    <ErrorBoundary onError={logout}>
      <PrivatePageTemplate>
        {!profile.onboardingIsFinished && <Onboarding />}
        <Route {...restProps} path={path} />
      </PrivatePageTemplate>
    </ErrorBoundary>
  )
}

ProtectedRoute.propTypes = {
  authPath: PropTypes.string,
  path: PropTypes.string.isRequired,
}

ProtectedRoute.defaultProps = {
  authPath: '/login',
}

export default ProtectedRoute
