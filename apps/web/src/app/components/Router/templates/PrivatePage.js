import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate, useLocation } from '@reach/router'

import PrivatePageTemplate from '../../../../pages/PrivatePageTemplate'

import { useAuth } from 'app/redux/auth'
import { useProviders } from 'app/redux/providers'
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
  const providers = useProviders()
  const projects = useProjects()
  const actions = useActions()
  const repositories = useRepositories()
  const applications = useApplications()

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

  useEffect(() => {
    profile.fetchProfile()
    setPath(href)
  }, [href])

  useEffect(() => {
    if (!isLogged) {
      navigate(authPath)
    }

    getInitialResources()
    startPolling()

    return () => actions.stopPolling()
  }, [])

  useEffect(() => {
    const profileData = profile.profile.data

    if (profileData && profileData.id) {
      profile.checkOnboardingFinished()
    }
  }, [profile.profile.data])

  useEffect(() => {
    if (repositories?.resetOpenedRepository?.data?.length > 0) {
      repositories.resetOpenedRepository()
    }

    if (providers?.openedProvider?.data?.id && !repositories.repositories.loading) {
      repositories.resetRepositories()
      repositories.fetchRepositories()
    }
  }, [
    providers.openedProvider.data,
    applications?.openedApplication
  ])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (providers?.links?.success) {
        providers.resetLinkSuccess()
        providers.fetchProviders()
        notifySuccess(`Your ${providers?.links?.selectedProvider} account was linked successfully!`)
        navigate('/profile/source-providers/')
      }
    }, 500)

    return () => clearTimeout(debouncer)
  }, [providers?.links?.success])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (providers?.links?.errors) {
        if (providers?.links?.errors?.provider) {
          notifyWarning(providers?.links?.errors?.provider[0])
        } else if (providers?.links?.errors?.provider_user_id) {
          notifyWarning(providers?.links?.errors?.provider_user_id[0])
        }
        providers.resetLinkError()
        navigate('/profile/source-providers/')
      }
    }, 500)

    return () => clearTimeout(debouncer)
  }, [providers?.links?.errors])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      const provider = params.get('provider')
      const code = params.get('code')
      const error = params.get('error')

      if (provider || code || error) {
        if (provider && code) {
          const parsedCode = code?.replace('/', '')
          const parsedProvider = provider?.replace('/', '')

          providers.addSourceProvider(parsedProvider, parsedCode)
        }

        if (error) {
          notifyWarning(error)
          navigate('/profile/source-providers/')
        }
      }
    }, 500)

    return () => clearTimeout(debouncer)
  }, [])

  return (<PrivatePageTemplate {...restProps} >{children}</PrivatePageTemplate>)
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
