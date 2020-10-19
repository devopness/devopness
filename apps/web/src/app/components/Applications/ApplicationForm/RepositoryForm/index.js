import PropTypes from 'prop-types'
import React, {
  useEffect,
  useState
} from 'react'
import { navigate, useParams } from '@reach/router'

import { useForm, Controller } from 'react-hook-form'

import useFormError from 'app/hooks/useFormError'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useApplicationsHook } from 'app/hooks/applications'
import { useEnvironments } from 'app/redux/environments'
import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'

import Loader from 'app/components/core/Loader'
import {
  Input,
  Label
} from '../../../../../components/Forms'

import Select from 'app/components/core/SelectHook'
import { ActionsControl } from 'app/components/core/Stepper'

import RepositorySelect from './RepositorySelect'
import ProviderSelect from './ProviderSelect'

import { Header, SubText } from './styled'

const ConnectSourceForm = ({ data }) => {
  const [selectEnvironments, setSelectEnvironments] = useState([])
  const { environments } = useEnvironments()
  const { fetchRepositories } = useRepositories()

  const { applicationId } = useParams()
  const { createApp, updateApp, resetApplication } = useApplicationsHook()

  const { openedProject } = useProjects()
  const { fetchProviders } = useProviders()
  const {
    register,
    handleSubmit,
    control,
    errors,
    setError,
    setValue,
    watch,
  } = useForm()

  const {
    openedApplication,
    fetchApplications,
    fetchApplicationFrameworks,
    frameworks,
    applications,
    resetApplicationsError,
    resetApplicationsSuccess,
    loading,
  } = useApplications()

  const { error, success } = applications

  useFormError(error, setError, resetApplicationsError)

  const watchlanguageAndFramework = watch('languageAndFramework')
  const watchProvider = watch('currentProvider')
  const watchRepository = watch('repository')

  const { onCancel, isInvalidForm } = data

  const onConfirm = (data, event) => {
    event.preventDefault()
    if (applicationId) {
      updateApp(data)
    } else {
      createApp(data)
    }
  }

  const getEnvironment = (environments) => {
    const [environment] = environments

    return {
      ...environment,
      value: environment.id,
      label: environment.name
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
    if (applicationId && frameworks?.frameworkOptions) {
      const selectedLanguage = frameworks.frameworkOptions.find(framework =>
        framework?.value?.language === openedApplication?.programming_language &&
        framework?.value?.framework === openedApplication?.framework
      )

      setValue(
        [
          { languageAndFramework: selectedLanguage },
          { name: openedApplication?.name },
          { publicDirectory: openedApplication?.public_directory },
          { entrypoint: openedApplication?.entrypoint },
          { root_directory: openedApplication?.root_directory },
          { environment: getEnvironment(openedApplication?.environments) },
        ]
      )
    }
  }, [
    openedApplication?.name,
    openedApplication?.public_directory,
    openedApplication?.root_directory,
    frameworks?.frameworkOptions,
    openedApplication?.environments
  ])

  useEffect(() => {
    if (watchlanguageAndFramework?.value?.public_directory) {
      setValue([{ publicDirectory: watchlanguageAndFramework?.value?.public_directory }])
    }
  }, [watchlanguageAndFramework, frameworks])

  useEffect(() => {
    resetApplication()

    if (!frameworks?.data && !frameworks?.loading) {
      fetchApplicationFrameworks()
    }
    fetchProviders()
  }, [])

  useEffect(() => {
    if (environments.data != null && !selectEnvironments.length) {
      const selectOptions = environments.data.map(({ id, name }) => ({
        label: name,
        value: id,
      }))

      setSelectEnvironments(selectOptions)
    }
  }, [environments])

  useEffect(() => {
    if (watchProvider && watchProvider?.value?.id) {
      const providerId = watchProvider.value.id

      fetchRepositories(providerId)
    }
  }, [watchProvider])

  return loading.openedApplication || applications.loading
    ? <Loader />
    : <>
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

        <ProviderSelect
          errors={errors}
          setValue={setValue}
          control={control}
          watchProvider={watchProvider}
        />

        <RepositorySelect
          errors={errors}
          setValue={setValue}
          control={control}
          watchRepository={watchRepository}
          repositoryApp={openedApplication?.repository}
        />

        <Label value='Domain' />
        <Input
          name='name'
          type='text'
          variant='outlined'
          placeholder='www.myawesomewebsite.com'
          error={errors?.name}
          inputref={register({ required: true })}
        />

        <Controller
          as={<Select />}
          label='Language/Framework'
          placeholder='Select your language'
          name='languageAndFramework'
          control={control}
          options={frameworks?.frameworkOptions}
          defaultValue={null}
          error={errors?.languageAndFramework}
          rules={{ required: true }}
        />

        <Label value='Web directory' />
        <Input
          name='publicDirectory'
          type='text'
          variant='outlined'
          placeholder='/public'
          error={errors?.publicDirectory}
          inputref={register({ required: true })}
        />

        <Label value='Root directory (optional)' />
        <Input
          name='root_directory'
          type='text'
          variant='outlined'
          placeholder='/e..g.: /src or /lib/src'
          error={errors?.root_directory}
          inputref={register()}
        />

        <Label value='Entrypoint' />
        <Input
          name='entrypoint'
          type='text'
          variant='outlined'
          placeholder='e.g.: index.js or server.js or index.php or my-site.wsgi:application'
          error={errors?.entrypoint}
          inputref={register({ required: true })}
        />

        <Controller
          as={<Select />}
          label='Environments'
          placeholder='Select your environment'
          name='environment'
          control={control}
          options={selectEnvironments}
          defaultValue={null}
          error={errors?.environment}
          rules={{ required: true }}
        />

        <ActionsControl
          onConfirm={onConfirm}
          onCancel={onCancel}
          isInvalidForm={isInvalidForm}
        />
      </form>
    </>
}

ConnectSourceForm.propTypes = {
  data: PropTypes.object,
}

export default ConnectSourceForm
