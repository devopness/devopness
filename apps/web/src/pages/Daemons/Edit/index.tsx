import React, { useState, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import { useEnvironments } from 'src/redux/environments'
import { useDaemons } from 'src/app/redux/daemons'

import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

import BuildingStep, { SelectOption } from './BuildingStep'
import useLocation from 'src/hooks/useLocation'

interface EditDaemonFormProps {
  name: string
  command: string
  working_directory: string
  process_count: number
  run_as_user: SelectOption
  auto_generated?: boolean
  environment: {
    label: string
    value: number
    servers: number[]
  }
}

interface EditDaemonProps {
  projectId: number
  environmentId: number
  daemonId: number
}

const EditDaemon = ({
  projectId,
  environmentId,
  daemonId,
}: EditDaemonProps) => {
  const [listSelectedServers, setListSelectedServers] = useState<number[]>([])
  const { navigate } = useLocation()
  const { openedEnvironment } = useEnvironments()
  const { openedDaemon, updateDaemon } = useDaemons()

  const useFormMethods = useForm<EditDaemonFormProps>({ mode: 'onBlur' })

  const handleCancel = () => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/daemons/${daemonId}/`
    )
  }

  const handleSubmit = (daemon: EditDaemonFormProps) => {
    const updateDaemonData: SdkModels.DaemonUpdate = {
      id: daemonId,
      name: daemon.name,
      command: daemon.command,
      working_directory: daemon.working_directory,
      process_count: daemon.process_count,
      run_as_user: daemon.run_as_user.value,
      environments: [
        {
          id: daemon.environment.value,
          name: daemon.environment.label,
          servers: daemon.environment.servers,
        },
      ],
    }

    updateDaemon(updateDaemonData)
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

  useEffect(() => {
    if (openedDaemon.success) {
      navigate(`/actions/${openedDaemon.actionId}/`)
    }
  }, [openedDaemon.success, openedDaemon.actionId])

  useEffect(() => {
    openedDaemon.data && handleSelectedServers(openedDaemon.data)
  }, [openedDaemon.data])

  const steppers: StepperDataProps<EditDaemonFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'name',
        'command',
        'working_directory',
        'run_as_user',
        'process_count',
      ],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Daemons"
          openedEnvironment={openedEnvironment.data}
          listSelectedServers={listSelectedServers}
        />
      ),
      validateFields: ['environment'],
    },
  ]

  const externalStepValidation = (step: number) => {
    const { environment } = useFormMethods.getValues()

    switch (step) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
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
        <Steppers<EditDaemonFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitting={openedDaemon.loading}
          error={openedDaemon.error}
          success={openedDaemon.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditDaemon
