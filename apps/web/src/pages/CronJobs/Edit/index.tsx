import BuildingStep, { SelectOption } from './BuildingStep'
import { Container, Steppers } from 'src/components/Forms'
import { FormProvider, useForm, useFormContext } from 'react-hook-form'
import React, { useEffect, useState } from 'react'

import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'
import { SdkModels } from '@devopness/sdk-js'
import { StepperDataProps } from 'src/components/Forms/Steppers'
import { useCronJobs } from 'src/redux/cron-jobs'
import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'
import useLocation from 'src/hooks/useLocation'

interface EditCronJobFormProps {
  name: string
  command: string
  pattern: SelectOption
  run_as_user: SelectOption
  environment: {
    label: string
    value: number
    servers: number[]
  }
}

interface EditCronJobProps {
  projectId: number
  environmentId: number
  cronjobId: number
}

const EditCronJob = ({
  projectId,
  environmentId,
  cronjobId,
}: EditCronJobProps) => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])
  const [listSelectedServers, setListSelectedServers] = useState<number[]>([])
  const { navigate } = useLocation()
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()
  const { openedCronJob, updateCronJob } = useCronJobs()

  const useFormMethods = useForm<EditCronJobFormProps>({ mode: 'onBlur' })

  const { error, success } = openedCronJob

  const onSubmit = (cronJob: EditCronJobFormProps) => {
    const updateCronJobData: SdkModels.CronJobUpdate = {
      id: cronjobId,
      name: cronJob.name,
      command: cronJob.command,
      pattern: cronJob.pattern.value,
      run_as_user: cronJob.run_as_user.value,
      environments: [
        {
          id: cronJob.environment.value,
          servers: cronJob.environment.servers,
        },
      ],
    }

    updateCronJob(updateCronJobData)
  }

  const onCancel = () => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/cronjobs/${cronjobId}/`
    )
  }

  const handleProjectUserOptions = () => {
    const openedProjectUsers = openedProject?.data?.os_users
    const projectUserOptions = openedProjectUsers.map(
      (projectUser: Record<string, any>) => ({
        label: projectUser.name,
        value: projectUser.name,
      })
    )

    setUserOptions(projectUserOptions)
  }

  const handleSelectedServers = (cronjob: SdkModels.CronJob) => {
    const cronjobServers = cronjob.servers

    if (Array.isArray(cronjobServers) && cronjobServers.length > 0) {
      const listIndexServers = cronjobServers.map(
        (server: SdkModels.Server) => server.id
      )
      setListSelectedServers(listIndexServers)
    }
  }

  const steppers: StepperDataProps<EditCronJobFormProps>[] = [
    {
      label: 'Building',
      component: (
        <BuildingStep
          useFormContext={useFormContext}
          userOptions={userOptions}
        />
      ),
      validateFields: ['name', 'command', 'pattern', 'run_as_user'],
    },
    {
      label: 'Environment',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Cron Jobs"
          openedEnvironment={openedEnvironment.data}
          listSelectedServers={listSelectedServers}
        />
      ),
      validateFields: ['environment'],
    },
  ]

  useEffect(() => {
    if (openedProject.data) {
      handleProjectUserOptions()
    }
  }, [openedProject.data])

  useEffect(() => {
    if (success) {
      navigate(`/actions/${openedCronJob.actionId}/`)
    }
  }, [error, success])

  useEffect(() => {
    openedCronJob.data && handleSelectedServers(openedCronJob.data)
  }, [])

  const externalStepValidation = (stepNumber: number) => {
    const formValues: EditCronJobFormProps = useFormMethods.getValues()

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
        <Steppers<EditCronJobFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={openedCronJob.loading}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditCronJob
