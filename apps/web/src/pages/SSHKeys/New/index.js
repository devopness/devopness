import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormContext,
  useFormContext
} from 'react-hook-form'

import empty_servers from 'assets/images/servers_module.svg'

import { useFormError } from 'app/hooks/useFormError'
import { useProjects } from 'app/redux/projects'
import { useSSHKeys } from 'app/redux/ssh-keys'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const NewSSHKey = () => {
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const { addSSHKeys, sshKeys, resetSSHKeysError } = useSSHKeys()

  const { error, success } = sshKeys

  const onSubmit = (data) => {
    const { name, public_key, environment } = data

    if (!environment.servers.length) {
      useFormMethods.setError('environment', 'empty', 'A environment must have at least one linked server.')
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
      component: <EnvironmentStepUtils
        useFormContext={useFormContext}
        headerTitle='In which environment this key will be inserted?'
        headerSubTitle='Select at least one server for the chosen environment.'
        skeletonImage={empty_servers}
        disabledTable={submitting}
      />,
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
