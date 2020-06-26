import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { navigate } from '@reach/router'

import { useCronJobs } from 'app/redux/cron-jobs'
import { useProjects } from 'app/redux/projects'
import { useFormError } from 'app/hooks/useFormError'

import { Container, Steppers } from '../../../../components/Forms'

import FirstStep from './FirstStep'
import SecondStep from './SecondStep'

const CronJobsForm = () => {
  const [userOptions, setUserOptions] = useState([])
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [fieldsData, setFieldsData] = useState({
    command: null,
    pattern: null,
    run_as_user: null,
    environment: null,
  })

  const {
    setValue,
    setError,
    errors,
    register,
    triggerValidation,
    control,
  } = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const { addCronJobs, resetCronJobsError, cronJobs } = useCronJobs()

  const { error, success } = cronJobs

  // handle fields change
  const handleChange = (fieldName, typeInput) => {
    switch (typeInput) {
      case 'select':
        return (event) => {
          const [selected] = event
          setValue(fieldName, selected)
          setFieldsData({ ...fieldsData, [fieldName]: selected })
          return selected
        }
      default:
        return (event) => {
          const value = event.target.value
          setValue(fieldName, value)
          setFieldsData({ ...fieldsData, [fieldName]: event.target.value })
        }
    }
  }

  const getUserOptions = () => {
    return openedProject.os_users.map((user) => ({
      label: user.name,
      value: user.name,
    }))
  }

  const onSubmit = () => {
    setLoadingSubmit()

    addCronJobs({
    //   command: fieldsData.command,
    //   run_as_user: fieldsData.run_as_user?.value,
    //   pattern: fieldsData.pattern?.value,
    //   auto_generated: false
    })
  }

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/cron-jobs/`)
  }

  useFormError(error, setError, resetCronJobsError)

  useEffect(() => {
    if (success) {
      navigate(`/projects/${openedProject.id}/cron-jobs/`)
    }
  }, [error, success])

  useEffect(() => {
    if (openedProject && openedProject.os_users) {
      setUserOptions(getUserOptions())
    }
  }, [openedProject])

  useEffect(() => {
    console.log(fieldsData)
  }, [fieldsData])

  const steppers = [
    {
      label: 'Building',
      component: <FirstStep
        fieldsData={fieldsData}
        handleChange={handleChange}
        register={register}
        control={control}
        errors={errors}
        userOptions={userOptions}
      />
    },
    {
      label: 'Environment',
      component: <SecondStep
        fieldsData={fieldsData}
        handleChange={handleChange}
        register={register}
        control={control}
        errors={errors}
        userOptions={userOptions}
      />
    }
  ]

  return (
    <Container>
      <Steppers
        errors={errors}
        validateStepForm={triggerValidation}
        steppersData={steppers}
        onSubmit={onSubmit}
        onCancel={onCancel}
        loadingSubmit={loadingSubmit}
      />
    </Container>
  )
}

export default CronJobsForm
