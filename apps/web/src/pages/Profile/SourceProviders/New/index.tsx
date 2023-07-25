import React, { useCallback, useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import Loader from 'src/app/components/core/Loader'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useSourceProviders } from 'src/redux/source-providers'

const NewSourceProvider = () => {
  const { notifyWarning, notifySuccess } = useNotifications()
  const { navigate } = useLocation()
  const query: URLSearchParams = new URLSearchParams(location.search)

  const { links, addSourceProvider, resetLinksError, resetLinksSuccess } =
    useSourceProviders()

  const navigateToSourceProviders = useCallback(() => {
    navigate('/profile/source-providers/')
  }, [
    navigate,
  ])

  const handleAddSourceProvider = useCallback(() => {
    if (query.has('error')) {
      const error = query.get('error')

      error && notifyWarning(error)
      navigateToSourceProviders()

      return
    }

    if (!query.has('provider') && !query.has('code')) {
      navigateToSourceProviders()
      return
    }

    const providerNames: string[] = Object.values(SdkModels.SourceProviderName)
    const provider = query.get('provider') || ''
    const code = query.get('code') || ''

    if (!providerNames.includes(provider) || !code) {
      navigateToSourceProviders()
      return
    }

    addSourceProvider(provider as SdkModels.SourceProviderName, code)
  }, [])

  useEffect(() => {
    handleAddSourceProvider()
  }, [])

  useEffect(() => {
    if (links.success) {
      resetLinksSuccess()

      notifySuccess(
        `Your ${links.selectedProvider} account was linked successfully!`
      )

      navigateToSourceProviders()
    }
  }, [
    links.success,
  ])

  useEffect(() => {
    if (links.error !== null) {
      if (Array.isArray(links.error?.provider)) {
        notifyWarning(links.error.provider[0])
      } else if (Array.isArray(links.error?.provider_user_id)) {
        notifyWarning(links.error.provider_user_id[0])
      } else if (Array.isArray(links.error?.callback_code)) {
        notifyWarning(links.error.callback_code[0])
      }

      resetLinksError()

      navigateToSourceProviders()
    }
  }, [
    links.error,
  ])

  return <Loader />
}

export default NewSourceProvider
