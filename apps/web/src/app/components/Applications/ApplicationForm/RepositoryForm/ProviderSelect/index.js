import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import { Controller } from 'react-hook-form'

import { useProviders } from 'app/redux/providers'
import { useApplications } from 'app/redux/applications'
import { useRepositories } from 'app/redux/repositories'

import { Select } from './styled'

const ProviderSelect = ({ errors, setValue, control, watchProvider }) => {
  const [providersOptions, setProvidersOptions] = useState([])

  const { repositories, openedRepository, selectRepository } = useRepositories()
  const { providers, openedProvider, selectProvider } = useProviders()
  const { openedApplication } = useApplications()

  // DEV Cause unwanted re-render
  const onProviderChange = (newProvider) => selectProvider(newProvider.id)

  const checkRedirect = _ => {
    if (watchProvider?.value === 'redirect') {
      navigate('/profile/source-providers/')
    }
  }

  const getProviderDisplayName = (provider) => {
    return `${provider.provider} (${provider.provider_user_nickname})`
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
      if (watchProvider?.value) {
        onProviderChange(watchProvider?.value)
      } else if (!watchProvider?.value) {
        if (openedProvider.data) {
          setValue([
            {
              currentProvider: {
                value: openedProvider,
                label: getProviderDisplayName(openedProvider.data)
              }
            }
          ])
        }
      }
    }
  }, [watchProvider?.value, openedProvider?.data])

  useEffect(() => {
    if (providers.data) {
      const options = providers.data.map((provider) => (
        {
          value: provider,
          label: getProviderDisplayName(provider)
        })
      )

      const connectAnotherAccount = { label: 'Connect another account', value: 'redirect' }
      setProvidersOptions([...options, connectAnotherAccount])
    }
  }, [providers.data])

  return (
    <Controller
      as={<Select onChange={checkRedirect()} />}
      label='Provider'
      placeholder='Select your provider'
      name='currentProvider'
      control={control}
      options={providersOptions}
      defaultValue={null}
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
