import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import { Controller } from 'react-hook-form'

import { useProviders } from 'app/redux/providers'
import { useApplications } from 'app/redux/applications'
import { useRepositories } from 'app/redux/repositories'

import { Select } from './styled'

function getProviderDisplayName (provider) {
  return `${provider.provider} (${provider.provider_user_nickname})`
}

const ProviderSelect = ({ errors, setValue, control, watchProvider }) => {
  const { repositories, openedRepository, selectRepository } = useRepositories()
  const { providers, openedProvider, selectProvider } = useProviders()

  let providersOptions = providers
    ? providers.map((provider) => (
      {
        value: provider,
        label: getProviderDisplayName(provider)
      }))
    : []

  providersOptions = [
    ...providersOptions,
    { label: 'Connect another account', value: 'redirect' }
  ]

  const onProviderChange = (newProvider) => selectProvider(newProvider.id) // DEV Cause unwanted re-render
  const { openedApplication } = useApplications()

  const checkRedirect = ev => {
    if (watchProvider?.value === 'redirect') {
      navigate('/profile/source-providers/')
    }
  }

  useEffect(() => {
    if (openedApplication?.source_provider?.id && providers) {
      selectProvider(openedApplication.source_provider.id)
    }
  }, [openedApplication, providers])

  useEffect(() => {
    if (
      openedApplication?.repository &&
      repositories?.data?.length > 0 &&
      openedRepository?.data?.length < 1
    ) {
      const repoName = openedApplication.repository.split('/')[1]
      selectRepository(repoName)
    }
  }, [repositories])

  useEffect(() => {
    if (!Object.is(watchProvider?.value, openedProvider)) {
      !watchProvider?.value &&
        openedProvider &&
        setValue([
          {
            currentProvider: {
              value: openedProvider,
              label: getProviderDisplayName(openedProvider)
            }
          }
        ])
      watchProvider?.value &&
        onProviderChange(watchProvider?.value)
    }
  }, [watchProvider?.value, openedProvider?.provider])

  return (
    <Controller
      as={<Select onChange={checkRedirect()} />}
      label='Provider'
      placeholder='Select your provider'
      name='currentProvider'
      control={control}
      options={providersOptions}
      error={errors?.currentProvider}
      rules={{ required: true }}
    />
  )
}

ProviderSelect.propTypes = {
  errors: PropTypes.object,
  setValue: PropTypes.func,
  control: PropTypes.object,
  watchProvider: PropTypes.object,
}

export default ProviderSelect
