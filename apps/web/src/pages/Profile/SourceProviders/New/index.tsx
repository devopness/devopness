import React, { useCallback, useEffect } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import useQuery from 'src/hooks/useQuery'
import { useSourceProviders } from 'src/redux/source-providers'
import { useNotifications } from 'src/hooks/notification'

import Loader from 'src/app/components/core/Loader'

const navigateToSourceProviders = () => {
  navigate('/profile/source-providers/')
}

const NewSourceProvider = () => {
  const { notifyWarning, notifySuccess } = useNotifications()
  const query = useQuery()

  const {
    links,
    addSourceProvider,
    resetLinksError,
    resetLinksSuccess,
  } = useSourceProviders()

  const handleAddSourceProvider = useCallback(() => {
    if (query.has('error')) {
      const error = query.get('error')

      notifyWarning(error)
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
        `Your ${links.selectedProvider} account was linked successfully!`,
      )

      navigateToSourceProviders()
    }
  }, [links.success])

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
  }, [links.error])

  return <Loader />
}

export default NewSourceProvider
