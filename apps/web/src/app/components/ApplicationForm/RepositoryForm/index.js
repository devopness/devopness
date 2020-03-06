import React, { useState } from 'react'
import PropTypes from 'prop-types'

import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'

import * as Yup from 'yup'
import { withFormik } from 'formik'

import { useWrappers } from 'app/helpers/redux'

import { ActionsControl } from 'app/components/core/Stepper'

import {
  propsToValues,
  REQUIRED,
} from 'app/helpers/forms'

import Select from 'app/components/core/Select'
import Input from 'app/components/core/Input'

import {
  Header,
  SubText,
} from './styled'

const languages = [
  {
    label: 'php/laravel',
    value: {
      language: 'php',
      framework: 'laravel'
    }
  },
  {
    label: 'python/djando',
    value: {
      language: 'python',
      framework: 'django'
    }
  },
  {
    label: 'nodejs/express',
    value: {
      language: 'nodejs',
      framework: 'express'
    }
  },
]

const ConnectSourceForm = (props) => {
  const { data, values } = props
  const {
    onConfirm,
    onCancel,
    isInvalidForm,
    language,
    setLanguage,
  } = data

  const { providers, openedProvider, selectProvider } = useProviders()
  const { repositories, openedRepository, selectRepository } = useRepositories()
  const onProviderChange = (newProvider) =>
    selectProvider(newProvider.id)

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

  return (
    <form onSubmit={(event) => onConfirm(values, event)} >

      <Header>Create application</Header>
      <SubText>
        Enter details your applications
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
        variant='outlined'
        name='application'
        label='Application Name'
        placeholder='Your domain '
      />

      <Input
        type='text'
        variant='outlined'
        name='domain'
        label='Domain'
        placeholder='Your domain '
      />

      <Select
        label='Language/Framework'
        name='language'
        options={languages}
        value={language}
        onChange={language => setLanguage(language)}
        placeholder='Select your language'
      />

      <Input
        type='text'
        variant='outlined'
        name='webDirectory'
        label='Web directory'
        placeholder='Your webDirectory '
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

const mapPropsToValues = propsToValues
  .fromInitialState({
    application: '',
    domain: '',
    webDirectory: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    validationSchema,
    mapPropsToValues,
  }),
)(ConnectSourceForm)
