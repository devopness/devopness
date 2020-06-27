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
    // addCronJobs,
    resetCronJobsError,
    cronJobs
  } = useCronJobs()

  const { error, success } = cronJobs

  // handle fields change
  const handleFieldChange = (fieldName, value) => {
    setFieldsData({ ...fieldsData, [fieldName]: value })
  }

  const getUserOptions = () => {
    return openedProject.os_users.map((user) => ({
      label: user.name,
      value: user.name,
    }))
  }

  const onSubmit = () => {
    setLoadingSubmit(true)
    console.log(fieldsData)
    // addCronJobs({
    //   name: 'cron with env',
    //   command: 'touch /tmp/cron-test-root-touch-1.txt',
    //   pattern: '* * * * *',
    //   run_as_user: 'devopness',
    //   environments: [
    //     {
    //       'id': 268,
    //       'servers': []
    //     }
    //   ]
    // })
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

  const steppers = [
    {
      label: 'Building',
      component: <FirstStep
        fieldsData={fieldsData}
        handleFieldChange={handleFieldChange}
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
        handleFieldChange={handleFieldChange}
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
        onSubmit={onSubmit}
        onCancel={onCancel}
        steppersData={steppers}
        loadingSubmit={loadingSubmit}
        validateStepForm={triggerValidation}
      />
    </Container>
  )
}

export default CronJobsForm
