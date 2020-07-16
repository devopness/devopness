import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormContext,
  useFormContext
} from 'react-hook-form'

import { useFormError } from 'app/hooks/useFormError'
import { useProjects } from 'app/redux/projects'
import { useSSHKeys } from 'app/redux/ssh-keys'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStep from './EnvironmentStep'

const NewSSHKey = () => {
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const { addSSHKeys, sshKeys, resetSSHKeysError } = useSSHKeys()

  const { error, success } = sshKeys

  const onSubmit = (data) => {
    const { name, public_key, environment } = data

    if (!environment.servers.length) {
      useFormMethods.setError('servers', 'empty', 'You need to select a server!')
    } else {
      addSSHKeys({
        name: name,
        public_key: public_key,
        environments: [{
          id: environment.value,
          servers: environment.servers
        }]
      })
      setSubmitting(true)
    }
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/ssh-keys/`)
  }

  useFormError(error, useFormMethods.setError, resetSSHKeysError)

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.id}/ssh-keys/`)
    }
  }, [error, success])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep useFormContext={useFormContext} />,
      fieldsRequired: ['name', 'public_key']
    },
    {
      label: 'Environment',
      component: <EnvironmentStep useFormContext={useFormContext} />,
      fieldsRequired: ['environment']
    }
  ]

  return (
    <Container noTopMargin>
      <FormContext {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          error={error}
          success={success}
        />
      </FormContext>
    </Container>
  )
}

export default NewSSHKey
