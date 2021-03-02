import React, { useEffect, useState, Fragment } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'
import { Controller, useFormContext } from 'react-hook-form'

import { useSourceProviders } from '../../../redux/source-providers'
import { useRepositories } from 'app/redux/repositories'

import {
  Text,
  Input,
  Label,
  Select,
} from '../../../components/Forms'

const RepositoryStep = ({ headerTitle, headerSubTitle }) => {
  const [sourceProvidersOptions, setSourceProvidersOptions] = useState([{ icon: 'add', label: 'Connect a new source provider account', value: 'redirect', isCreateLink: true }])
  const [repositoriesOptions, setRepositoriesOptions] = useState([])
  const [isWeb, setIsWeb] = useState(false)

  const {
    errors,
    control,
    watch,
    register,
    setValue,
  } = useFormContext()

  const { fetchProviders, providers } = useSourceProviders()
  const { fetchRepositories, repositories, resetRepositories } = useRepositories()

  const watchSourceProvider = watch('source_provider')
  const watchApplicationType = watch('application_type')

  useEffect(() => {
    if (watchApplicationType) {
      setIsWeb(watchApplicationType.value === 'web')
    }
  }, [watchApplicationType])

  useEffect(() => {
    if (providers.data && providers.data.length > 0) {
      const options = providers.data.map((sourceProvider) => {
        return {
          icon: sourceProvider.provider,
          label: `${sourceProvider.provider_human_readable} (${sourceProvider.provider_user_nickname})`,
          value: sourceProvider
        }
      })

      const connectAnotherAccount = { icon: 'add', label: 'Connect a new source provider account', value: 'redirect', isCreateLink: true }
      setSourceProvidersOptions([...options, connectAnotherAccount])
    }
  }, [providers.data])

  useEffect(() => {
    if (repositories.data && repositories.data.length > 0) {
      const options = repositories.data.map((repository) => {
        return {
          label: `${repository.full_name} (${repository.user_name})`,
          value: repository
        }
      })

      setRepositoriesOptions(options)
    }
  }, [repositories.data])

  useEffect(() => {
    resetRepositories()
    setRepositoriesOptions([])
    setValue('repository', null)

    if (watchSourceProvider && watchSourceProvider.value) {
      if (watchSourceProvider.value === 'redirect') {
        navigate('/profile/source-providers/')
      } else {
        fetchRepositories(watchSourceProvider.value.id)
      }
    }
  }, [watchSourceProvider])

  useEffect(() => {
    fetchProviders()
  }, [])

  return (<Fragment>
    <Text
      title={headerTitle}
      subTitle={headerSubTitle}
    />

    <Label
      key='source_provider_label'
      value='Source provider'
    />
    <Controller
      as={<Select />}
      key='source_provider'
      name='source_provider'
      control={control}
      options={sourceProvidersOptions}
      defaultValue={null}
      error={errors?.source_provider}
      rules={{ required: true }}
    />

    <Label
      key='repository_label'
      value='Repository'
    />
    <Controller
      as={<Select
        dataError={repositories?.error}
        isLoading={repositories?.loading}
      />}
      key='repository'
      name='repository'
      control={control}
      options={repositoriesOptions}
      defaultValue={null}
      error={errors?.repository}
      rules={{ required: true }}
    />

    <Label
      key='application_type_label'
      value='Application Type'
      help
      helpValue={`
        If you want your application to be accessible on the Web,
        Devopness will provide the installation of a web server on
        the selected servers that will be accessible from a domain
        name of your choice.
      `}
    />
    <Controller
      as={<Select />}
      key='application_type'
      name='application_type'
      control={control}
      options={[
        { label: 'Web', value: 'web' },
        { label: 'Non-Web', value: 'non-web' },
      ]}
      defaultValue={null}
      error={errors?.application_type}
      rules={{ required: true }}
    />

    <Label key='domain_name_label' value={isWeb ? 'Domain-name' : 'Name'} />
    {
      isWeb
        ? (
          <Input
            type='text'
            key='domain_name'
            name='domain_name'
            placeholder='www.myawesomewebsite.com'
            error={errors?.domain_name}
            inputref={register({ required: true })}
          />
        )
        : (
          <Input
            type='text'
            key='name'
            name='name'
            placeholder='My Awesome Web site'
            error={errors?.name}
            inputref={register({ required: true })}
          />
        )
    }
  </Fragment>)
}

RepositoryStep.propTypes = {
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default RepositoryStep
