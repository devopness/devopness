import React, { useEffect, useState, Fragment } from 'react'
import PropTypes from 'prop-types'
import { Controller, useFormContext } from 'react-hook-form'

import { useSourceProviders } from 'src/redux/source-providers'
import { useRepositories } from 'app/redux/repositories'
import useLocation from 'src/hooks/useLocation'

import { Text, Input, Label, Select } from 'src/components/Forms'

const defaultSourceProvidersOptions = [
  {
    icon: 'add',
    label: 'Connect a new source provider account',
    value: 'redirect',
    isCreateLink: true,
  },
]

const RepositoryStep = ({ headerTitle, headerSubTitle }) => {
  const [sourceProvidersOptions, setSourceProvidersOptions] = useState(
    defaultSourceProvidersOptions
  )
  const [repositoriesOptions, setRepositoriesOptions] = useState([])
  const [isWeb, setIsWeb] = useState(false)

  const { navigate } = useLocation()

  const { formState, control, watch, register, setValue } = useFormContext()

  const { fetchProviders, providers } = useSourceProviders()
  const { fetchRepositories, repositories, resetRepositories } =
    useRepositories()

  const watchSourceProvider = watch('source_provider')
  const watchApplicationType = watch('application_type')

  useEffect(() => {
    if (Array.isArray(providers.data)) {
      const sourceProvidersOptions = providers.data.map((sourceProvider) => ({
        icon: sourceProvider.provider,
        label: `${sourceProvider.provider_human_readable} (${sourceProvider.provider_user_nickname})`,
        value: sourceProvider,
      }))

      setSourceProvidersOptions([
        ...sourceProvidersOptions,
        ...defaultSourceProvidersOptions,
      ])
    }
  }, [providers.data])

  useEffect(() => {
    if (Array.isArray(repositories.data)) {
      const repositoriesOptions = repositories.data.map((repository) => ({
        label: `${repository.full_name} (${repository.user_name})`,
        value: repository,
      }))

      setRepositoriesOptions(repositoriesOptions)
    }
  }, [repositories.data])

  useEffect(() => {
    if (watchApplicationType && watchApplicationType.hasOwnProperty('value')) {
      const isApplicationTypeWeb = watchApplicationType.value === 'web'
      setIsWeb(isApplicationTypeWeb)
    }
  }, [watchApplicationType])

  useEffect(() => {
    if (watchSourceProvider && watchSourceProvider.hasOwnProperty('value')) {
      if (watchSourceProvider.value === 'redirect') {
        navigate('/profile/source-providers/')
      } else if (watchSourceProvider.value?.id) {
        setValue('repository', null)
        fetchRepositories(watchSourceProvider.value.id)
      }
    }

    return function clearRepositories() {
      return resetRepositories()
    }
  }, [watchSourceProvider])

  useEffect(() => {
    fetchProviders()
  }, [])

  return (
    <Fragment>
      <Text title={headerTitle} subTitle={headerSubTitle} />

      <Label key="source_provider_label" value="Source provider" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={sourceProvidersOptions}
            error={formState.errors?.source_provider}
            {...controllerProps}
          />
        )}
        key="source_provider"
        name="source_provider"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label key="repository_label" value="Repository" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            options={repositoriesOptions}
            inputref={ref}
            isLoading={repositories.loading}
            error={formState.errors?.repository || repositories?.error}
            {...controllerProps}
          />
        )}
        key="repository"
        name="repository"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label
        key="application_type_label"
        value="Application Type"
        help
        helpValue={`
        If you want your application to be accessible on the Web, Devopness will provide the installation of a web server on the selected servers that will be accessible from a domain name of your choice.
      `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[
              { label: 'Web', value: 'web' },
              { label: 'Non-Web', value: 'non-web' },
            ]}
            error={formState.errors?.application_type}
            {...controllerProps}
          />
        )}
        key="application_type"
        name="application_type"
        defaultValue={null}
        rules={{ required: true }}
      />

      <Label
        key="domain_name_label"
        value={isWeb ? 'Domain name' : 'Name'}
        help
        helpValue={
          isWeb
            ? `
        The DNS address to be used to access this application on the internet.
      `
            : ''
        }
      />
      {isWeb ? (
        <Input
          type="text"
          key="domain_name"
          name="domain_name"
          placeholder="www.myawesomewebsite.com"
          error={formState.errors?.domain_name}
          inputref={register({ required: true })}
        />
      ) : (
        <Input
          type="text"
          key="name"
          name="name"
          placeholder="My Awesome Web site"
          error={formState.errors?.name}
          inputref={register({ required: true })}
        />
      )}
    </Fragment>
  )
}

RepositoryStep.propTypes = {
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default RepositoryStep
