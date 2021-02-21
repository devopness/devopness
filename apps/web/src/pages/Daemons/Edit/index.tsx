import React, { useState, useEffect } from 'react'
import { navigate, useParams } from '@reach/router'
import { useForm, useFormContext, FormProvider } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { useProjects } from '../../../app/redux/projects'
import { useDaemons } from '../../../app/redux/daemons'
import { useFormError } from '../../../hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'
import { StepperDataType } from '../../../components/Forms/Steppers'
import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

import BuildingStep, { SelectOption } from './BuildingStep'

import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface DaemonFormProps {
  name: string;
  command: string;
  working_directory: string;
  process_count: number;
  run_as_user: SelectOption;
  auto_generated?: boolean;
  environment: {
    label: string;
    value: number;
    servers: number[];
  }
}

const EditDaemon = (): JSX.Element => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const { daemonId } = useParams()
  const useFormMethods = useForm({ mode: 'onBlur' })
  const { setError, setValue } = useFormMethods

  const { openedProject } = useProjects()
  const {
    openedDaemons,
    updateDaemon,
    fetchDaemonById,
    resetOpenedDaemonData,
    resetOpenedDaemonError
  } = useDaemons()
  const { error, success } = openedDaemons

  const handleCancel = () => {
    if (openedProject?.data && openedDaemons?.data) {
      navigate(`/projects/${openedProject.data.id}/daemons/${openedDaemons.data.id}/`)
    }
  }

  const handleSubmit = (daemon: DaemonFormProps) => {
    const updateDaemonData: SdkModels.DaemonUpdate = {
      id: openedDaemons?.data?.id,
      name: daemon.name,
      command: daemon.command,
      working_directory: daemon.working_directory,
      process_count: daemon.process_count,
      run_as_user: daemon.run_as_user.value,
      environments: [{
        id: daemon.environment.value,
        name: daemon.environment.label,
        servers: daemon.environment.servers
      }]
    }

    updateDaemon(updateDaemonData)
    setSubmitting(true)
  }

  const handleSetEnvironmentDefaultValues = () => {
    const { environments } = openedDaemons.data

    if (environments.length > 0) {
      const environment = environments[0]

      setValue('environment', {
        label: environment.name,
        value: environment.id,
        servers: openedDaemons?.data?.servers?.map((server: SdkModels.Server) => (server.id))
      })
    }
  }

  const steppers: StepperDataType[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      fieldsRequired: [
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
        disableSelect
      />,
      fieldsRequired: ['environment']
    }
  ]

  const externalStepValidation = (step: number) => {
    const { environment } = useFormMethods.getValues()

    switch (step) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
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

  useFormError(error, useFormMethods.setError, resetOpenedDaemonError)

  useEffect(() => {
    if (openedDaemons?.data) {
      handleSetEnvironmentDefaultValues()
    }
  }, [openedDaemons.data])

  useEffect(() => {
    if (success && openedDaemons?.data?.id) {
      navigate(`/projects/${openedProject?.data?.id}/daemons/${openedDaemons?.data?.id}/`)
    }

    setSubmitting(false)
  }, [error, success])

  useEffect(() => {
    fetchDaemonById(daemonId)
    return () => { resetOpenedDaemonData() }
  }, [])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitting={submitting}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditDaemon
