import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'

import { useDaemons } from '../../../app/redux/daemons'
import { useProjects } from '../../../app/redux/projects'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'
import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

export interface SelectOption {
  label: string;
  value: string | number;
  servers: SdkModels.EnvironmentLinkItem[];
}

interface CronJobsFormProps {
  name: string;
  command: string;
  working_directory: string;
  process_count: number;
  run_as_user: SelectOption;
  auto_generated?: boolean;
  environment: {
    label: number;
    value: any;
    servers: Array<number>;
  };
}

const DaemonForm = () => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm<CronJobsFormProps>({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const {
    addDaemons,
    daemons,
    resetDaemonsError
  } = useDaemons()

  const { error, success } = daemons

  const externalStepValidation = (step: number) => {
    const { environment } = useFormMethods.getValues()

    switch (step) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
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

  const onSubmit = (data: CronJobsFormProps) => {
    addDaemons({
      name: data.name,
      command: data.command,
      working_directory: data.working_directory,
      process_count: data.process_count,
      run_as_user: data.run_as_user.value,
      auto_generated: data.auto_generated,
      environments: [{
        id: data.environment.value,
        servers: data.environment.servers
      }]
    })
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/daemons/`)
  }

  const handleSetProjectUserOptions = () => {
    const openedProjectUsers = openedProject.data.os_users

    const projectUserOptions = openedProjectUsers.map((props: Record<string, any>) => ({
      label: props.name,
      value: props.name,
    }))

    setUserOptions(projectUserOptions)
  }

  useEffect(() => {
    if (openedProject.data) {
      handleSetProjectUserOptions()
    }
  }, [openedProject.data])

  useEffect(() => {
    setSubmitting(false)
    if (success) {
      navigate(`/projects/${openedProject.data?.id}/daemons/`)
    }
    return function clearErrors() {
      (error !== null) && resetDaemonsError()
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
        'working_directory',
        'run_as_user',
        'process_count'
      ]
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='In which environment will this Daemon run?'
        headerSubTitle='Select at least one server for the chosen environment'
        skeletonImage={EMPTY_SERVERS}
        disabledTable={submitting}
      />,
      validateFields: ['environment']
    }
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<CronJobsFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={submitting}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default DaemonForm
