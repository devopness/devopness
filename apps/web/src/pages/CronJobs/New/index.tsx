import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'

import { useCronJobs } from 'src/app/redux/cron-jobs'
import { useProjects } from 'src/app/redux/projects'
import { useEnvironments } from 'src/redux/environments'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import BuildingStep from './BuildingStep'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

export interface SelectOption {
  label: string;
  value: string;
}

export interface CronJobsFormProps {
  name: string;
  command: string;
  pattern: SelectOption;
  run_as_user: SelectOption;
  environment: {
    label: number;
    value: number;
    servers: Array<number>;
  };
}
interface CronJobProps {
  projectId: string;
  environmentId: string;
}

const CronJobsForm = ({ projectId, environmentId }: CronJobProps) => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])

  const useFormMethods = useForm<CronJobsFormProps>({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const {
    cronJobs,
    addCronJobs,
    resetCronJobsError,
  } = useCronJobs()

  const { error, success } = cronJobs

  const onSubmit = (cronjob: CronJobsFormProps) => {
    const cronJobCreate: SdkModels.CronJobCreate = {
      project_id: Number(projectId),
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
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/cronjobs/`)
  }

  const handleSetProjectUserOptions = () => {
    const openedProjectUsers = openedProject.data?.os_users

    const projectUserOptions = openedProjectUsers.map((projectUser: Record<string, any>) => ({
      label: projectUser.name,
      value: projectUser.name,
    }))

    setUserOptions(projectUserOptions)
  }

  useEffect(() => {
    if (openedProject.data) {
      handleSetProjectUserOptions()
    }
  }, [openedProject.data])

  useEffect(() => {
    if (success) {
      navigate(`/actions/${cronJobs.actionId}/`)
    }
    return function clearErrors() {
      (error !== null) && resetCronJobsError()
    }
  }, [error, success])

  const steppers: StepperDataProps<CronJobsFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep
        useFormContext={useFormContext}
        userOptions={userOptions}
      />,
      validateFields: [
        'name',
        'command',
        'pattern',
        'run_as_user'
      ]
    },
    {
      label: 'Servers',
      component: <EnvironmentServerStepUtils
        moduleName='Cron Jobs'
        openedEnvironment={openedEnvironment.data}
      />,
      validateFields: ['environment']
    }
  ]

  const externalStepValidation = (stepNumber: number) => {
    const formValues: CronJobsFormProps = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues.environment.servers.length === 0) {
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

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<CronJobsFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={cronJobs.loading}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default CronJobsForm
