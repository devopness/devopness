import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import PropTypes from 'prop-types'

import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import * as Yup from 'yup'
import { withFormik } from 'formik'

import { useWrappers } from 'app/helpers/redux'

import { ActionsControl } from 'app/components/core/Stepper'
import { languages } from '../constants'

import {
  REQUIRED,
} from 'app/helpers/forms'

import Select from 'app/components/core/Select'
import Input from 'app/components/core/Input'

import {
  Header,
  SubText,
} from './styled'

const ConnectSourceForm = (props) => {
  const { data, values } = props
  const {
    onCancel,
    isInvalidForm,
    openedProject,
  } = data

  const [name, setName] = useState('')
  const [publicDirectory, setPublicDirectory] = useState('')
  const [rootDirectory, setRootDirectory] = useState('')
  const [entrypoint, setEntrypoint] = useState('')
  const [languageAndFramework, setLanguageAndFramework] = useState('')

  const {
    openedApplication,
    fetchApplications,
    upsertApplication,
    fetchApplicationFrameworks,
    frameworks,
    applications,
  } = useApplications()

  const { providers, openedProvider, selectProvider } = useProviders()
  const { repositories, openedRepository, selectRepository } = useRepositories()

  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      const selectedLanguage = languages.find(lang =>
        lang.value.language === openedApplication.programming_language
      )
      selectedLanguage && setLanguageAndFramework(selectedLanguage)
      openedApplication.name && setName(openedApplication.name)
      openedApplication.public_directory && setPublicDirectory(openedApplication.public_directory)
      openedApplication.root_directory && setRootDirectory(openedApplication.root_directory)
      openedApplication.entrypoint && setEntrypoint(openedApplication.entrypoint)
    }
  }, [openedApplication])

  useEffect(() => {
    if (!frameworks.data && !applications.loading) {
      fetchApplicationFrameworks()
    }
    return () => {
      setName('')
      setPublicDirectory('')
      setLanguageAndFramework('')
    }
  }, [])

  const getFrameworkDefault = (languageLabel, frameworkLabel) => {
    const [selectedLanguage] = frameworks.data.language_runtimes
      .filter(language =>
        language.name === languageLabel ||
        language.displayable_name === languageLabel
      )

    const [selectedFramework] = selectedLanguage &&
      selectedLanguage.frameworks
        .filter(framework =>
          framework.name ===
          (frameworkLabel || 'none')
        )

    if (!languageAndFramework.value.language || !languageAndFramework.value.framework) {
      setLanguageAndFramework({
        ...languageAndFramework,
        value: {
          language: selectedLanguage.name,
          framework: selectedFramework.name
        }
      })
    }
    return selectedFramework && selectedFramework.defaults
  }

  useEffect(() => {
    if (
      languageAndFramework.value &&
      frameworks &&
      frameworks.language_runtimes
    ) {
      const { language, framework } = languageAndFramework.value
      const defaultSettings = getFrameworkDefault(language, framework)
      setPublicDirectory(defaultSettings.public_directory)
    }
  }, [languageAndFramework, frameworks])

  const onConfirm = () => {
    const { language, framework } = languageAndFramework.value
    if (openedApplication && openedApplication.id) {
      const newApplicationData = {
        'id': openedApplication.id,
        'name': name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.id,
        'public_directory': publicDirectory,
        'root_directory': rootDirectory,
        'source_provider_id': openedProvider.id,
        'repository': openedRepository.full_name,
      }
      upsertApplication(newApplicationData)
    } else {
      const newApplicationData = {
        'name': name,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.id,
        'public_directory': publicDirectory,
        'root_directory': rootDirectory,
        'source_provider_id': openedProvider.id,
        'repository': openedRepository.full_name,
      }
      upsertApplication(newApplicationData)
    }

    navigate(`/projects/${openedProject.id}/applications/`)
    fetchApplications()
  }

  const onProviderChange = (newProvider) => selectProvider(newProvider.id)

  const providersOptions = providers && providers.map((provider) => {
    return {
      value: provider,
      label: provider.provider
    }
  })
  const currentProvider = openedProvider && openedProvider.provider && {
    label: openedProvider.provider,
    value: openedProvider
  }

  const onRepositoryChange = (newRepository) =>
    selectRepository(newRepository.name)

  const repositoriesOptions = repositories && repositories.data && repositories.data.map((repository) => {
    return {
      value: repository,
      label: repository.name
    }
  })

  const currentRepository = openedRepository && openedRepository.name && {
    label: openedRepository.name,
    value: openedRepository
  }
  const headerText = openedApplication && openedApplication.id ? 'General settings' : 'Create application'
  const headerSubtext = openedApplication && openedApplication.id
    ? 'You will edit the general setting of your application'
    : 'Enter details your applications'

  return (
    <form key='form' onSubmit={(event) => onConfirm(values, event)} >

      <Header>{headerText}</Header>
      <SubText>
        {headerSubtext}
      </SubText>
      <Select
        label='Provider'
        value={currentProvider}
        onChange={provider => onProviderChange(provider.value)}
        options={providersOptions}
        placeholder='Select your provider'
      />

      <Select
        label='Repository'
        value={currentRepository}
        onChange={repository => onRepositoryChange(repository.value)}
        options={repositoriesOptions}
        placeholder='Select your repository'
      />

      <Input
        type='text'
        key='bla'
        variant='outlined'
        value={name}
        onChange={event => setName(event.target.value)}
        name='domain'
        label='Domain'
        placeholder='www.myawesomewebsite.co '
      />

      <Select
        label='Language/Framework'
        name='language'
        options={frameworks.frameworkOptions}
        value={languageAndFramework}
        onChange={language => setLanguageAndFramework(language)}
        placeholder='Select your language'
      />

      <Input
        type='text'
        variant='outlined'
        value={publicDirectory}
        onChange={event => setPublicDirectory(event.target.value)}
        name='public_directory'
        label='Web directory'
        placeholder='/public'
      />

      <Input
        type='text'
        variant='outlined'
        value={rootDirectory}
        onChange={event => setRootDirectory(event.target.value)}
        name='root_directory'
        label='Root directory (optional)'
        placeholder='/e..g.: /src or /lib/src'
      />

      <Input
        type='text'
        variant='outlined'
        value={entrypoint}
        onChange={event => setEntrypoint(event.target.value)}
        name='entrypoint'
        label='Entrypoint'
        placeholder='e.g.: index.js or server.js or index.php or my-site.wsgi:application'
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
  values: PropTypes.object,
}

const validationSchema = Yup.object()
  .shape({
    command: Yup.string().required(REQUIRED),
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    validationSchema,
  }),
)(ConnectSourceForm)
