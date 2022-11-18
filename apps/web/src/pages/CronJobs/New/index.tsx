import React, { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'
import BuildingStep from './BuildingStep'
import { useProjects } from 'src/app/redux/projects'
import useLocation from 'src/hooks/useLocation'
import { useCronJobs } from 'src/redux/cron-jobs'
import { useEnvironments } from 'src/redux/environments'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

export interface SelectOption {
  label: string
  value: string
}

export interface CronJobsFormProps {
  name: string
  command: string
  pattern: SelectOption
  run_as_user: SelectOption
  environment: {
    label: number
    value: number
    servers: Array<number>
  }
}
interface CronJobProps {
  projectId: string
  environmentId: string
}

const CronJobsForm = ({ projectId, environmentId }: CronJobProps) => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])
  const [loadPageError, setLoadPageError] = useState<string | undefined>(
    undefined
  )
  const { navigate } = useLocation()
  const useFormMethods = useForm<CronJobsFormProps>({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { cronJobs, addCronJobs, resetCronJobData } = useCronJobs()

  const { error, success } = cronJobs

  const onSubmit = (cronjob: CronJobsFormProps) => {
    const cronJobCreate: SdkModels.CronJobProjectCreate = {
      project_id: Number(projectId),
      name: cronjob.name,
      command: cronjob.command,
      pattern: cronjob.pattern.value,
      run_as_user: cronjob.run_as_user.value,
      environments: [
        {
          id: cronjob.environment.value,
          servers: cronjob.environment.servers,
        },
      ],
    }

    addCronJobs(cronJobCreate)
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/cronjobs/`)
  }

  const handleSetProjectUserOptions = () => {
    const openedProjectUsers = openedProject.data?.os_users

    if (!openedProjectUsers) {
      setLoadPageError(
        `Error loading 'Run as' field data, please try again later.`
      )
      return
    }

    const projectUserOptions = openedProjectUsers.map(
      (projectUser: Record<string, any>) => ({
        label: projectUser.name,
        value: projectUser.name,
      })
    )

    setUserOptions(projectUserOptions)
  }

  useEffect(() => {
    if (openedProject.data) {
      handleSetProjectUserOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedProject.data])

  useEffect(() => {
    if (success) {
      navigate(`/actions/${cronJobs.actionId}/`)
    }
    return function clearErrors() {
      resetCronJobData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [success, cronJobs.actionId])

  const steppers: StepperDataProps<CronJobsFormProps>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          userOptions={userOptions}
          setLoadPageError={setLoadPageError}
          loadPageError={loadPageError}
        />
      ),
      validateFields: ['name', 'command', 'pattern', 'run_as_user'],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Cron Jobs"
          openedEnvironment={openedEnvironment.data}
        />
      ),
      validateFields: ['environment'],
    },
  ]

  const externalStepValidation = (stepNumber: number) => {
    const formValues: CronJobsFormProps = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues.environment.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.',
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!',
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
