import React, { useState } from 'react'
import * as Yup from 'yup'
import { withFormik } from 'formik'

import { useWrappers } from 'app/helpers/redux'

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

const repositories = [
  {
    label: 'Projeto Mock1',
    value: 'mock1'
  },
  {
    label: 'Project Mock2',
    value: 'mock2'
  },
  {
    label: 'Project Mock3',
    value: 'mock3'
  },
]
const languages = [
  {
    label: 'php/laravel',
    value: 'mock1'
  },
  {
    label: 'python/djando',
    value: 'mock2'
  },
  {
    label: 'nodejs/express',
    value: 'mock3'
  },
]

const ConnectSourceForm = () => {

  const [repository, setRepository] = useState(null)
  const [language, setLanguage] = useState(null)
  const [domain, setDomain] = useState('')
  const [webDirectory, setWebDirectory] = useState('')

  return (
    <>
      <Header>Create application</Header>
      <SubText>
        Enter details your applications
      </SubText>

      <Select
        label='Repository'
        value={repository}
        onChange={repository => setRepository(repository)}
        options={repositories}
        placeholder='Select your repository'
      />

      <Input
        type='text'
        variant='outlined'
        name='domain'
        label='Domain'
        value={domain}
        onChange={event => setDomain(event.target.value)}
        placeholder='Your domain '
      />

      <Select
        label='Repository'
        value={language}
        onChange={language => setLanguage(language)}
        options={languages}
        placeholder='Select your language'
      />

      <Input
        type='text'
        variant='outlined'
        name='webDirectory'
        label='Web directory'
        value={webDirectory}
        onChange={event => setWebDirectory(event.target.value)}
        placeholder='Your webDirectory '
      />

    </>
  )
}

const validationSchema = Yup.object()
  .shape({
    command: Yup.string().required(REQUIRED),
  })

const mapPropsToValues = propsToValues
  .fromInitialState({
    command: '',
  })

export default useWrappers(
  withFormik({
    enableReinitialize: true,
    validationSchema,
    mapPropsToValues,
  }),
)(ConnectSourceForm)
