import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { Redirect, Route } from 'react-router-dom'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'
import Onboarding from 'app/components/Onboarding'
import Loader from 'app/components/core/Loader'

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
  const { isLogged } = useAuth()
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
    projects.fetchApplicationsList(projects.openedProject.id)

    return () => {
      actions.stopPolling()
    }
  }, [])

  useEffect(() => {
    if (projects.openedProject.id) {
      // TODO ssh fetch is beign called at every letter type, treat this
      sshKeys.fetchSSHKeys()
      deployments.fetchDeployments()
      const params = new URLSearchParams(restProps.location.search)
      const provider = params.get('provider')
      const code = params.get('code')
      provider && code && profile.linkSocialProvider(provider, code)
    }
  }, [projects.openedProject])

  // Create new Application on project creation
  useEffect(() => {
    projects.openedProject.id &&
    // TODO fetchProjects should return associated applications.
    projects.upsertApplication({
      ...projects.openedProject.applications,
      projectId: projects.openedProject.id,
      name: projects.openedProject.name,
      framework: 'laravel',
      programming_language: 'php',
    })
  }, [projects.openedProject.id])

  // Update onboarding state when profile data arrives
  useEffect(() => {
    profile.profile.data && profile.profile.data.id &&
      profile.checkOnboardingFinished()
  }, [profile.profile.data])

  const isLoading = (
    projects.loading.projectsList ||
    profile.profile.loading
  )

  if (isLoading) {
    return <Loader />
  }

  return (
    <PrivatePageTemplate>
      {!profile.onboardingIsFinished && <Onboarding />}
      <Route {...restProps} path={path} />
    </PrivatePageTemplate>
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
