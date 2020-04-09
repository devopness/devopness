import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'

import * as Yup from 'yup'
import { withFormik } from 'formik'

import { useNotifications } from 'app/hooks/notification'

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
  ControlContainer,
} from './styled'

const providerOptions = [
  {
    label: 'GitHub',
    value: 'github'
  },
  {
    label: 'GitLab',
    value: 'gitlab'
  },
  {
    label: 'BitBucket',
    value: 'bitbucket'
  },
]

const ConnectSourceForm = () => {
  const [optionsSelectedProvider, setOptionsSelectedProvider] = useState(providerOptions[0])

  const { notifySuccess } = useNotifications()
  const { fetchProviders, providers, links, resetLinkSuccess, selectedProvider } = useProfile()

  const avaiableLinks = providers.links

  const onSubmit = ev => {
    ev.preventDefault()
    const selectedLink = avaiableLinks[optionsSelectedProvider.value]
    selectedLink && window.location.replace(selectedLink)
  }

  const onCancel = ev => {
    ev.preventDefault()
    navigate(`/projects/`)
  }

  useEffect(() => {
    fetchProviders()
    if (links?.success) {
      notifySuccess(`Your ${selectedProvider} account was linked successfully!`)
      resetLinkSuccess()
    }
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
          value={optionsSelectedProvider}
          onChange={provider => setOptionsSelectedProvider(provider)}
          options={providerOptions}
        />
        <ControlContainer>
          <Button onClick={onCancel}>
            CANCEL
          </Button>
          <Button type='submit'>
            CONFIRM
          </Button>
        </ControlContainer>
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
