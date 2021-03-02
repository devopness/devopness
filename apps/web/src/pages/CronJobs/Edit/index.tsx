import React, { useEffect, useState } from 'react'
import { navigate, useParams } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { useProjects } from '../../../app/redux/projects'
import { useCronJobs } from '../../../app/redux/cron-jobs'

import { Container, Steppers } from '../../../components/Forms'
import { StepperDataProps } from '../../../components/Forms/Steppers'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'
import BuildingStep, { SelectOption } from './BuildingStep'

import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface EditCronJobFormProps {
  name: string;
  command: string;
  pattern: SelectOption;
  run_as_user: SelectOption;
  environment: {
    label: string;
    value: number;
    servers: number[];
  }
}

const EditCronJob = (): JSX.Element => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])
  const [submitting, setSubmitting] = useState<boolean>(false)

  const useFormMethods = useForm<EditCronJobFormProps>({ mode: 'onBlur' })
  const { setValue, setError } = useFormMethods

  const { cronJobId } = useParams()
  const { openedProject } = useProjects()
  const {
    openedCronJob,
    updateCronJob,
    fetchCronJobsById,
    resetOpenedCronJobData,
    resetCronJobsError
  } = useCronJobs()
  const { error, success } = openedCronJob

  const handleSubmit = (cronJob: EditCronJobFormProps) => {
    const openedCronJobData: SdkModels.CronJob | null = openedCronJob.data

    if (openedCronJobData !== null) {
      const updateCronJobData: SdkModels.CronJobUpdate = {
        id: openedCronJobData.id,
        name: cronJob.name,
        command: cronJob.command,
        pattern: cronJob.pattern.value,
        run_as_user: cronJob.run_as_user.value,
        environments: [{
          id: cronJob.environment.value,
          servers: cronJob.environment.servers
        }]
      }

      updateCronJob(updateCronJobData)
      setSubmitting(true)
    }
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject?.data?.id}/cronjobs/${openedCronJob?.data?.id}/`)
  }

  const handleSetProjectUserOptions = () => {
    const openedProjectUsers = openedProject?.data?.os_users
    const projectUserOptions = openedProjectUsers.map((props: Record<string, any>) => ({
      label: props.name,
      value: props.name
    }))

    setUserOptions(projectUserOptions)
  }

  const handleSetEnvironmentDefaultValues = () => {
    const { environments } = openedCronJob.data

    if (environments.length > 0) {
      const environment = environments[0]
      setValue('environment', {
        label: environment.name,
        value: environment.id,
        servers: openedCronJob?.data?.servers?.map((server: SdkModels.Server) => (server.id))
      })
    }
  }

  useEffect(() => {
    if (openedProject.data) {
      handleSetProjectUserOptions()
    }
  }, [openedProject.data])

  useEffect(() => {
    if (openedCronJob.data) {
      handleSetEnvironmentDefaultValues()
    }
  }, [openedCronJob.data])

  useEffect(() => {
    if (success && openedCronJob.data !== null) {
      navigate(`/projects/${openedProject?.data?.id}/cronjobs/${openedCronJob.data.id}/`)
    }
    setSubmitting(false)
    return function clearError() {
      resetCronJobsError()
    }
  }, [error, success])

  useEffect(() => {
    fetchCronJobsById(cronJobId)
    return () => {
      resetOpenedCronJobData()
    }
  }, [])

  const steppers: StepperDataProps<EditCronJobFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep
        useFormContext={useFormContext}
        userOptions={userOptions}
      />,
      validateFields: ['name', 'command', 'pattern', 'run_as_user']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='Choose the servers you want to run this Cron Job'
        headerSubTitle='Select at least one server of your environments for the sync of that cron.'
        skeletonImage={EMPTY_SERVERS}
        disabledTable={submitting}
        disableSelect
      />,
      validateFields: ['environment']
    }
  ]

  const externalStepValidation = (stepNumber: number) => {
    const formValues: EditCronJobFormProps = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (formValues.environment.servers.length === 0) {
          setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.'
          })

          setError('servers', {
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
        <Steppers<EditCronJobFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          error={error}
          success={success}
          submitting={openedCronJob.loading}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditCronJob
