import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormContext,
  useFormContext
} from 'react-hook-form'

import empty_servers from 'assets/images/servers_module.svg'

import { useCronJobs } from 'app/redux/cron-jobs'
import { useProjects } from 'app/redux/projects'
import { useFormError } from 'app/hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const NewCronJobs = () => {
  const [userOptions, setUserOptions] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({
    defaultValues: {
      name: null,
      command: null,
      pattern: null,
      run_as_user: null,
      environment: null,
    },
    mode: 'onBlur'
  })

  const { openedProject } = useProjects()
  const {
    addCronJobs,
    resetCronJobsError,
    cronJobs
  } = useCronJobs()

  const { error, success } = cronJobs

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
    const { name, command, pattern, run_as_user, environment } = data

    addCronJobs({
      name: name,
      command: command,
      pattern: pattern.value,
      run_as_user: run_as_user.value,
      environments: [{
        id: environment.value,
        servers: environment.servers
      }]
    })
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/cronjobs/`)
  }

  const getUserOptions = () => {
    return openedProject.os_users.map(({ name }) => ({
      label: name,
      value: name,
    }))
  }

  useFormError(error, useFormMethods.setError, resetCronJobsError)

  useEffect(() => {
    if (openedProject && openedProject.os_users) {
      setUserOptions(getUserOptions())
    }
  }, [openedProject])

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.id}/cronjobs/`)
    }
  }, [error, success])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep
        useFormContext={useFormContext}
        userOptions={userOptions}
      />,
      fieldsRequired: ['name', 'command', 'pattern', 'run_as_user']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        useFormContext={useFormContext}
        headerTitle='Choose the servers you want to run this Cron Job'
        headerSubTitle='Select at least one server of your environments for the sync of that cron.'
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

export default NewCronJobs
