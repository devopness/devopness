import React, { useState, useEffect } from 'react'
import * as Yup from 'yup'
import { withFormik } from 'formik'
import { navigate } from '@reach/router'

import { useWrappers } from 'app/helpers/redux'
import { useProfile } from 'app/redux/profile'

import {
  propsToValues,
  REQUIRED,
} from 'app/helpers/forms'

import Select from 'app/components/core/Select'
import FormLayout from 'app/components/core/FormLayout'

import {
  Header,
  SubText,
  Button,
} from './styled'

const providers = [
  {
    label: 'GitLab',
    value: 'gitlab'
  },
  {
    label: 'GitHub',
    value: 'github'
  },
  {
    label: 'BitBucket',
    value: 'bitbucket'
  },
]

const ConnectSourceForm = () => {
  const [provider, setProvider] = useState(providers[0])
  const { fetchProviders } = useProfile()

  const onSubmit = ev => console.log(ev)
  const onCancel = () => navigate(`/projects`)

  useEffect(() => {
    fetchProviders()
  }, [])

  return (
    <form onSubmit={onSubmit}>
      <FormLayout>
        <Header>Connect your code</Header>
        <SubText>
          To start you need to connect source code providers to
          your account.
        </SubText>

        <Select
          label='Providers'
          value={provider}
          onChange={provider => setProvider(provider)}

          options={providers}
        />

        <Button onClick={onCancel}>
          CANCEL
        </Button>
        <Button type='submit'>
          CONFIRM
        </Button>
      </FormLayout>
    </form>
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
