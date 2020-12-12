import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormProvider,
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
  const {
    addSSHKeys,
    sshKeys,
    resetSSHKeysError
  } = useSSHKeys()

  const { error, success } = sshKeys

  const externalStepValidation = (stepNumber) => {
    const { environment } = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.'
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!'
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (data) => {
    const { name, public_key, environment } = data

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

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/ssh-keys/`)
  }

  useFormError(error, useFormMethods.setError, resetSSHKeysError)

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.data?.id}/ssh-keys/`)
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
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default NewSSHKey
