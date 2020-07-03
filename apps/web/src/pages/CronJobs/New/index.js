import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useCronJobs } from 'app/redux/cron-jobs'
import { useProjects } from 'app/redux/projects'
import { useFormError } from 'app/hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStep from './EnvironmentStep'

const NewCronJobs = () => {
  const [userOptions, setUserOptions] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const {
    setValue,
    setError,
    clearError,
    register,
    triggerValidation,
    handleSubmit,
    errors,
    control,
  } = useForm({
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
    cron_jobs
  } = useCronJobs()

  const { error, success } = cron_jobs

  const onSubmit = (data) => {
    const { name, command, pattern, run_as_user, environment } = data

    if (!environment.servers.length) {
      setError('servers', 'empty', 'You need to select a server!')
    } else {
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

  useFormError(error, setError, resetCronJobsError)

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
        setValue={setValue}
        register={register}
        control={control}
        errors={errors}
        userOptions={userOptions}
      />,
      fieldsRequired: ['name', 'command', 'pattern', 'run_as_user']
    },
    {
      label: 'Environment',
      component: <EnvironmentStep
        setError={setError}
        setValue={setValue}
        register={register}
        control={control}
        errors={errors}
        clearError={clearError}
        userOptions={userOptions}
      />,
      fieldsRequired: ['environment']
    }
  ]

  return (
    <Container noTopMargin>
      <Steppers
        steppersData={steppers}
        onSubmit={onSubmit}
        onCancel={() => onCancel()}
        submitting={submitting}
        triggerValidation={triggerValidation}
        handleSubmit={handleSubmit}
        error={error}
        success={success}
      />
    </Container>
  )
}

export default NewCronJobs
