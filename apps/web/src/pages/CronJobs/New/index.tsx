import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useCronJobs } from '../../../app/redux/cron-jobs'
import { useProjects } from '../../../app/redux/projects'
import { useFormError } from '../../../hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

export type SelectOption = {
  label: string;
  value: any;
}

export type CronJobsFormProps = {
  name: string;
  command: string;
  pattern: SelectOption;
  run_as_user: SelectOption;
  environment: {
    label: number;
    value: any;
    servers: Array<number>;
  };
}

const CronJobsForm = () => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm<CronJobsFormProps>({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const {
    addCronJobs,
    resetCronJobsError,
    cronJobs
  } = useCronJobs()

  const { error, success } = cronJobs

  const externalStepValidation = (stepNumber: number) => {
    const formValues: Record<string, any> = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues?.environment?.servers.length === 0) {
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

  const onSubmit = (cronjob: CronJobsFormProps) => {
    const cronJobCreate: SdkModels.CronJobCreate = {
      project_id: openedProject.data?.id,
      name: cronjob.name,
      command: cronjob.command,
      pattern: cronjob.pattern.value,
      run_as_user: cronjob.run_as_user.value,
      environments: [{
        id: cronjob.environment.value,
        servers: cronjob.environment.servers
      }]
    }

    addCronJobs(cronJobCreate)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/cronjobs/`)
  }

  const handleSetProjectUserOptions = () => {
    const openedProjectUsers = openedProject.data?.os_users

    const projectUserOptions = openedProjectUsers.map((props: Record<string, any>) => ({
      label: props.name,
      value: props.name,
    }))

    setUserOptions(projectUserOptions)
  }

  useFormError(error, useFormMethods.setError, resetCronJobsError)

  useEffect(() => {
    if (openedProject.data) {
      handleSetProjectUserOptions()
    }
  }, [openedProject.data])

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.data?.id}/cronjobs/`)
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
        headerTitle='Choose the servers you want to run this Cron Job'
        headerSubTitle='Select at least one server of your environments for the sync of that cron.'
        skeletonImage={EMPTY_SERVERS}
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

export default CronJobsForm
