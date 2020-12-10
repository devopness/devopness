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
import { useNotifications } from 'app/hooks/notification'

// TODO re-enable fetch profile providers and repos for Github insertion
const PrivatePage = ({
  path,
  authPath,
  children,
  ...restProps
}) => {
  const { href } = useLocation()
  const { setPath } = useRoutes()
  const { isLogged } = useAuth()
  const profile = useProfile()
  const projects = useProjects()
  const actions = useActions()
  const repositories = useRepositories()
  const applications = useApplications()
  const {
    links,
    openedProvider,
    fetchProviders,
    addSourceProvider,
    resetLinksSuccess,
    resetLinksError
  } = useSourceProviders()

  const { notifyWarning, notifySuccess } = useNotifications()

  const getInitialResources = () => {
    profile.fetchProfile()
    projects.fetchProjectsList()
  }

  const startPolling = () => {
    if (!actions.isPooling) {
      actions.startPolling()
    }
  }

  const params = new URLSearchParams(restProps.location.search)

  const handleProvider = () => {
    const provider = params.get('provider')
    const code = params.get('code')
    const error = params.get('error')

    if (provider || code || error) {
      if (provider && code) {
        const parsedCode = code.replace('/', '')
        const parsedProvider = provider.replace('/', '')

        addSourceProvider(parsedProvider, parsedCode)
      }

      if (error) {
        notifyWarning(error)
        navigate('/profile/source-providers/')
      }
    }
  }

  const handleProvidersLinksErrors = () => {
    if (links.errors !== null) {
      if (Array.isArray(links.errors?.provider)) {
        notifyWarning(links.errors?.provider[0])
      } else if (Array.isArray(links.errors?.provider_user_id)) {
        notifyWarning(links.errors?.provider_user_id[0])
      }
      resetLinksError()
      navigate('/profile/source-providers/')
    }
  }

  const handleProvidersLinksSuccess = () => {
    if (links.success && links.selectedProvider) {
      resetLinksSuccess()
      fetchProviders()

      notifySuccess(`Your ${links.selectedProvider} account was linked successfully!`)
      navigate('/profile/source-providers/')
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
  }, [
    openedProvider.data,
    applications?.openedApplication
  ])

  useEffect(() => {
    const debouncer = setTimeout(() => handleProvidersLinksSuccess(), 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [links?.success])

  useEffect(() => {
    const debouncer = setTimeout(() => handleProvidersLinksErrors(), 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [links.errors])

  useEffect(() => {
    const debouncer = setTimeout(() => handleProvider(), 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [])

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

  return (
    <PrivatePageTemplate
      {...restProps}
    >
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
  authPath: '/login/',
}

export default PrivatePage
