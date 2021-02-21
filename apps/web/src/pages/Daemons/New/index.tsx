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
import { useFormError } from '../../../hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'

import BuildingStep from './BuildingStep'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'
import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

export type SelectOption = {
  label: string;
  value: string | number;
  servers: SdkModels.EnvironmentLinkItem;
}

interface CronJobsFormProps {
  name: string;
  command: string;
  working_directory: string;
  process_count: number;
  run_as_user: SelectOption;
  auto_generated?: boolean;
  environment: SelectOption
}

const DaemonForm = () => {
  const [userOptions, setUserOptions] = useState<SelectOption[]>([])
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({ mode: 'onBlur' })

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
    const {
      name,
      command,
      working_directory,
      process_count,
      auto_generated,
      run_as_user,
      environment
    } = data

    addDaemons({
      name: name,
      command: command,
      working_directory: working_directory,
      process_count: process_count,
      run_as_user: run_as_user?.value,
      auto_generated: auto_generated,
      environments: [{
        id: environment.value,
        servers: environment.servers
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

  useFormError(error, useFormMethods.setError, resetDaemonsError)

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
  }, [error, success])

  const steppers = [
    {
      label: 'Building',
      component: <BuildingStep
        useFormContext={useFormContext}
        userOptions={userOptions}
      />,
      fieldsRequired: ['name', 'command', 'working_directory', 'run_as_user', 'process_count']
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='In which environment will this Daemon run?'
        headerSubTitle='Select at least one server for the chosen environment'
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

export default DaemonForm
