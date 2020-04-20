import PropTypes from 'prop-types'
import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

import useFormError from 'app/hooks/useFormError'
import { useProviders } from 'app/redux/providers'
import { useForm, Controller } from 'react-hook-form'

import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import Loader from 'app/components/core/Loader'
import Input from 'app/components/core/InputHook'
import Select from 'app/components/core/SelectHook'
import { ActionsControl } from 'app/components/core/Stepper'

import { Header, SubText } from './styled'

const ConnectSourceForm = ({ data }) => {
  console.log('renderizei')
  const methods = useForm()
  const {
    register,
    handleSubmit,
    control,
    errors,
    setError,
    setValue,
    watch,
  } = methods

  console.log('errors')
  console.log(errors)

  const {
    openedApplication,
    fetchApplications,
    upsertApplication,
    fetchApplicationFrameworks,
    frameworks,
    applications,
    resetApplicationsError,
    resetApplicationsSuccess,
  } = useApplications()

  const { providers, openedProvider, selectProvider } = useProviders()
  const { repositories, openedRepository, selectRepository } = useRepositories()

  const { error, success } = applications

  useFormError(error, setError, resetApplicationsError)

  const watchlanguageAndFramework = watch('languageAndFramework')
  const watchProvider = watch('currentProvider')
  const watchRepository = watch('repository')

  const {
    onCancel,
    isInvalidForm,
    openedProject,
  } = data

  const providersOptions = providers?.map((provider) => ({ value: provider, label: provider.provider }))
  const repositoriesOptions = repositories?.data?.map((repository) => ({ value: repository, label: repository.name }))

  const onProviderChange = (newProvider) => selectProvider(newProvider.id) // DEV Cause unwanted re-render
  const onRepositoryChange = (newRepository) => selectRepository(newRepository?.name) // DEV Cause unwanted re-render

  const onConfirm = (data, event) => {
    event.preventDefault()

    const { language, framework, deploymentSettings } = data.languageAndFramework.value
    if (openedApplication && openedApplication.id) {
      const newApplicationData = {
        ...openedApplication,
        'name': data.name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.id,
        'public_directory': data.publicDirectory,
        'root_directory': data.root_directory,
        'source_provider_id': openedProvider.id,
        'repository': data.repository.value.full_name,
        'entrypoint': data.entrypoint,
      }
      upsertApplication(newApplicationData)
    } else {
      const newApplicationData = {
        'name': data.name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.id,
        'public_directory': data.publicDirectory,
        'root_directory': data.root_directory,
        'source_provider_id': openedProvider.id,
        'repository': openedRepository.full_name,
        'data.entrypoint': data.entrypoint,
        'deployment_settings': deploymentSettings,
      }
      upsertApplication(newApplicationData)
    }
  }

  useEffect(() => {
    if (success) {
      navigate(`/projects/${openedProject.id}/applications/`)
      resetApplicationsSuccess()
      fetchApplications()
    }
  }, [success])

  useEffect(() => {
    if (openedApplication?.id && frameworks?.frameworkOptions) {
      const selectedLanguage = frameworks.frameworkOptions.find(framework =>
        framework.value.language === openedApplication.programming_language &&
        framework.value.framework === openedApplication.framework
      )
      setValue(
        [
          { languageAndFramework: selectedLanguage },
          { name: openedApplication?.name },
          { publicDirectory: openedApplication?.public_directory },
          { publicDirectory: openedApplication?.public_directory },
          { entrypoint: openedApplication?.entrypoint },
          { root_directory: openedApplication?.root_directory },
        ]
      )
    }
  }, [openedApplication])

  useEffect(() => {
    if (frameworks && !frameworks.data && !applications.loading) {
      fetchApplicationFrameworks()
    }
    return () => { }
  }, [])

  useEffect(() => {
    if (watchlanguageAndFramework?.value?.public_directory) {
      setValue([{ publicDirectory: watchlanguageAndFramework?.value?.public_directory }])
    }
  }, [watchlanguageAndFramework, frameworks])

  useEffect(() => {
    console.log('running for provider')
    if (!Object.is(watchProvider?.value, openedProvider)) {
      !watchProvider?.value &&
        openedProvider &&
        setValue([{ currentProvider: { value: openedProvider, label: openedProvider.provider } }])
      watchProvider?.value &&
        onProviderChange(watchProvider?.value)
    }
  }, [watchProvider?.value, openedProvider?.provider])

  useEffect(() => {
    console.log('running for repository')
    if (!Object.is(watchRepository?.value, openedRepository)) {
      !watchRepository?.value &&
        openedRepository &&
        setValue([{ repository: { value: openedRepository, label: openedRepository.name } }])

      watchRepository?.value &&
        onRepositoryChange(watchRepository?.value)
    }
  }, [watchRepository, openedRepository])

  return applications.loading
    ? <Loader />
    : (

      <form key='form' onSubmit={handleSubmit(onConfirm)} >
        <Header>
          {
            openedApplication?.id
              ? 'General settings'
              : 'Create application'
          }
        </Header>
        <SubText>
          {

            openedApplication?.id
              ? 'You will edit the general setting of your application'
              : 'Enter details your applications'
          }
        </SubText>

        <Controller
          as={<Select />}
          label='Provider'
          placeholder='Select your provider'
          name='currentProvider'
          control={control}
          options={providersOptions}
          error={errors?.currentProvider}
          rules={{ required: true }}
        />

        <Controller
          as={<Select />}
          label='Repository'
          placeholder='Select your repository'
          name='repository'
          control={control}
          options={repositoriesOptions}
          error={errors?.repository}
          rules={{ required: true }}
        />
        <Input
          name='name'
          type='text'
          label='Domain'
          variant='outlined'
          placeholder='www.myawesomewebsite.com'
          error={errors?.name}
          inputref={register()}
        />

        <Controller
          as={<Select />}
          label='Language/Framework'
          placeholder='Select your language'
          name='languageAndFramework'
          control={control}
          options={frameworks?.frameworkOptions}
          error={errors?.languageAndFramework}
          rules={{ required: true }}
        />

        <Input
          name='publicDirectory'
          type='text'
          label='Web directory'
          variant='outlined'
          placeholder='/public'
          error={errors?.publicDirectory}
          inputref={register({ required: true })}
        />

        <Input
          name='root_directory'
          type='text'
          label='Root directory (optional)'
          variant='outlined'
          placeholder='/e..g.: /src or /lib/src'
          error={errors?.root_directory}
          inputref={register()}
        />

        <Input
          name='entrypoint'
          type='text'
          label='Entrypoint'
          variant='outlined'
          placeholder='e.g.: index.js or server.js or index.php or my-site.wsgi:application'
          error={errors?.entrypoint}
          inputref={register({ required: true })}
        />

        <ActionsControl
          onConfirm={onConfirm}
          onCancel={onCancel}
          isInvalidForm={isInvalidForm}
        />
      </form >
    )
}
ConnectSourceForm.propTypes = {
  data: PropTypes.object,
}
export default ConnectSourceForm
