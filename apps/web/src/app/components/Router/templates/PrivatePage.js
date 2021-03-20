import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate, useLocation } from '@reach/router'

import PrivatePageTemplate from '../../../../pages/PrivatePageTemplate'

import { useAuth } from '../../../../redux/auth'
import { useSourceProviders } from '../../../../redux/source-providers'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useActions } from 'app/redux/actions'
import { useRepositories } from 'app/redux/repositories'
import { useRoutes } from 'app/redux/routes'

// TODO re-enable fetch profile providers and repos for Github insertion
const PrivatePage = ({ authPath, children, ...restProps }) => {
  const { href } = useLocation()
  const { setPath } = useRoutes()
  const { isLogged } = useAuth()
  const profile = useProfile()
  const projects = useProjects()
  const actions = useActions()
  const repositories = useRepositories()
  const applications = useApplications()
  const { openedProvider } = useSourceProviders()

  const getInitialResources = () => {
    profile.fetchProfile()
    projects.fetchProjects()
  }

  const startPolling = () => {
    if (!actions.isPooling) {
      actions.startPolling()
    }
  }

  const handleRepositories = () => {
    if (repositories?.resetOpenedRepository?.data?.length > 0) {
      repositories.resetOpenedRepository()
    }

    if (openedProvider.data && !repositories.repositories.loading) {
      repositories.resetRepositories()
      repositories.fetchRepositories()
    }
  }

  useEffect(() => {
    const profileData = profile.profile.data
    if (profileData && profileData.id) {
      profile.checkOnboardingFinished()
    }
  }, [profile.profile.data])

  useEffect(() => {
    handleRepositories()
  }, [openedProvider.data, applications?.openedApplication])

  useEffect(() => {
    profile.fetchProfile()
    setPath(href)
  }, [href])

  useEffect(() => {
    if (isLogged) {
      getInitialResources()
      startPolling()
    } else {
      navigate(authPath)
    }

    return () => {
      actions.stopPolling()
    }
  }, [])

  return <PrivatePageTemplate {...restProps}>{children}</PrivatePageTemplate>
}

PrivatePage.propTypes = {
  children: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired,
  authPath: PropTypes.string,
  path: PropTypes.string,
}

PrivatePage.defaultProps = {
  authPath: '/login/',
}

export default PrivatePage
