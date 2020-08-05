import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormContext,
  useFormContext
} from 'react-hook-form'

import empty_servers from 'assets/images/servers_module.svg'

import { useDaemons } from 'app/redux/daemons'
import { useProjects } from 'app/redux/projects'
import { useFormError } from 'app/hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const NewDaemon = () => {
  const [userOptions, setUserOptions] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const { addDaemons, daemons, resetDaemonsError } = useDaemons()

  const { error, success } = daemons

  const externalStepValidation = (stepNumber) => {
    const { environment } = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
          useFormMethods.setError('environment', 'empty', 'A environment must have at least one server checked.')
          useFormMethods.setError('servers', 'empty', 'You need to select a server!')
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (data) => {
    const {
      name,
      command,
      working_directory,
      process_count,
      run_as_user,
      auto_generated,
      environment
    } = data

    addDaemons({
      name: name,
      command: command,
      working_directory: working_directory,
      process_count: process_count,
      run_as_user: run_as_user?.value,
      auto_generated: auto_generated,
      environments: [{
        id: environment.value,
        servers: environment.servers
      }]
    })
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/daemons/`)
  }

  const getUserOptions = () => {
    return openedProject.os_users.map(({ name }) => ({
      label: name,
      value: name,
    }))
  }

  useFormError(error, useFormMethods.setError, resetDaemonsError)

  useEffect(() => {
    if (openedProject && openedProject.os_users) {
      setUserOptions(getUserOptions())
    }
  }, [openedProject])

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.id}/daemons/`)
    }
  }, [error, success])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep
        useFormContext={useFormContext}
        userOptions={userOptions}
      />,
      fieldsRequired: ['name', 'command', 'working_directory', 'run_as_user', 'process_count']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        useFormContext={useFormContext}
        headerTitle='In which environment will this Daemon run?'
        headerSubTitle='Select at least one server for the chosen environment'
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
          externalStepValidation={externalStepValidation}
        />
      </FormContext>
    </Container>
  )
}

export default NewDaemon
