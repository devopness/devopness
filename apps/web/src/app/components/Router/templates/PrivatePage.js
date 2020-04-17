import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import PrivatePageTemplate from 'app/components/PrivatePageTemplate'

import { useAuth } from 'app/redux/auth'
import { useProviders } from 'app/redux/providers'
import { useProfile } from 'app/redux/profile'
import { useProjects } from 'app/redux/projects'
import { useActions } from 'app/redux/actions'
import { useRepositories } from 'app/redux/repositories'
import { useNotifications } from 'app/hooks/notification'

// TODO re-enable fetch profile providers and repos for Github insertion
const PrivatePage = ({
  path,
  authPath,
  children,
  ...restProps
}) => {
  const { isLogged } = useAuth()
  const profile = useProfile()
  const providers = useProviders()
  const projects = useProjects()
  const actions = useActions()
  const repositories = useRepositories()

  const { notifyWarning, notifySuccess } = useNotifications()

  const getInitialResources = () => {
    profile.fetchProfile()
    projects.fetchProjectsList()
  }

  const startPolling = () => !actions.isPooling &&
    actions.startPolling()

  const handleRedirect = () => {
    const params = new URLSearchParams(restProps.location.search)
    const provider = params.get('provider')
    const code = params.get('code')
    const error = params.get('error')
    provider && code && profile.linkSocialProvider(provider, code)
    error && notifyWarning(error)

    if (profile?.links?.success) {
      notifySuccess(`Your ${provider} account was linked successfully!`)
      profile.resetLinkSuccess()
    }

    if (provider || code || error) { navigate('/profile/') }
    if (!isLogged) { navigate(authPath) }
  }

  useEffect(() => {
    handleRedirect()
    getInitialResources()
    startPolling()

    return () => actions.stopPolling()
  }, [])

  useEffect(() => {
    const profileData = profile.profile.data
    if (profileData && profileData.id) {
      profile.checkOnboardingFinished()
      profileData['social_accounts'] &&
        providers.setProviders(profileData['social_accounts'])
    }
  }, [profile.profile.data])

  useEffect(() => {
    providers.openedProvider &&
      providers.openedProvider.id &&
      repositories.fetchRepositories()
  }, [providers.openedProvider])

  return (
    <>
      <PrivatePageTemplate {...restProps} >
        {children}
      </PrivatePageTemplate>
    </>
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
