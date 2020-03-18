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

  const [domain, setDomain] = useState('')
  const [directory, setDirectory] = useState('')
  const [root, setRoot] = useState('')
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
      setLanguageAndFramework(selectedLanguage)
      setDomain(openedApplication.name)
      setDirectory(openedApplication.public_directory)
      setRoot(openedApplication.root_directory)
    }
  }, [openedApplication])

  useEffect(() => {
    if (!frameworks.data && !applications.loading) {
      fetchApplicationFrameworks()
    }
    return () => {
      setDomain('')
      setDirectory('')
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
      setDirectory(defaultSettings.public_directory)
    }
  }, [languageAndFramework, frameworks])

  const onConfirm = () => {
    const { language, framework } = languageAndFramework.value
    if (openedApplication && openedApplication.id) {
      const newApplicationData = {
        'id': openedApplication.id,
        'name': domain,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.id,
        'public_directory': directory,
        'root_directory': root,
        'source_provider_id': openedProvider.id,
        'repository': openedRepository.full_name,
      }
      upsertApplication(newApplicationData)
    } else {
      const newApplicationData = {
        'name': domain,
        'framework': framework,
        'programming_language': language,
        'project_id': openedProject.id,
        'public_directory': directory,
        'root_directory': root,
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
        value={domain}
        onChange={event => setDomain(event.target.value)}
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
        value={directory}
        onChange={event => setDirectory(event.target.value)}
        name='public_directory'
        label='Web directory'
        placeholder='/public'
      />

      <Input
        type='text'
        variant='outlined'
        value={root}
        onChange={event => setRoot(event.target.value)}
        name='root_directory'
        label='Root directory'
        placeholder='/e..g.: /src or /lib/src'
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
