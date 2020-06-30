import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useCronJobs } from 'app/redux/cron-jobs'
import { useProjects } from 'app/redux/projects'
import { useFormError } from 'app/hooks/useFormError'

import { Container, Steppers } from '../../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStep from './EnvironmentStep'

const CronJobsForm = () => {
  const [userOptions, setUserOptions] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [fieldsData, setFieldsData] = useState({
    name: null,
    command: null,
    pattern: null,
    run_as_user: null,
    environments: null
  })

  const {
    setError,
    register,
    triggerValidation,
    errors,
    control,
  } = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const {
    addCronJobs,
    resetCronJobsError,
    cronJobs
  } = useCronJobs()

  const { error, success } = cronJobs

  // handle fields change
  const handleFieldChange = (fieldName, value) => {
    setFieldsData({ ...fieldsData, [fieldName]: value })
  }

  const onSubmit = () => {
    setSubmitting(true)

    const data = {
      name: fieldsData.name,
      command: fieldsData.command,
      pattern: fieldsData.pattern.value,
      run_as_user: fieldsData.run_as_user.value,
      environments: [{
        id: fieldsData.environments.value,
        servers: fieldsData.environments.servers.map(server => (server.id))
      }]
    }

    addCronJobs(data)
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/cron-jobs/`)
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
      navigate(`/projects/${openedProject.id}/cron-jobs/`)
    }
  }, [error, success])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep
        fieldsData={fieldsData}
        handleFieldChange={handleFieldChange}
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
        fieldsData={fieldsData}
        handleFieldChange={handleFieldChange}
        register={register}
        control={control}
        errors={errors}
        userOptions={userOptions}
      />,
      fieldsRequired: ['environment']
    }
  ]

  return (
    <Container>
      <Steppers
        steppersData={steppers}
        onSubmit={onSubmit}
        onCancel={onCancel}
        submitting={submitting}
        triggerValidation={triggerValidation}
        error={error}
        success={success}
      />
    </Container>
  )
}

export default CronJobsForm
