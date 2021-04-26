import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { useDaemons } from 'src/app/redux/daemons'
import { useEnvironments } from 'src/redux/environments'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import BuildingStep, { SelectOption } from './BuildingStep'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'
import useLocation from 'src/hooks/useLocation'

interface DaemonFormProps {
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

interface DaemonProps {
  projectId: number
  environmentId: number
}

const DaemonForm = ({ projectId, environmentId }: DaemonProps) => {
  const { navigate } = useLocation()
  const { openedEnvironment } = useEnvironments()
  const { addDaemons, daemons, resetDaemonsData } = useDaemons()

  const useFormMethods = useForm<DaemonFormProps>({ mode: 'onBlur' })

  const onSubmit = (data: DaemonFormProps) => {
    addDaemons(projectId, {
      name: data.name,
      command: data.command,
      working_directory: data.working_directory,
      process_count: data.process_count,
      run_as_user: data.run_as_user.value,
      auto_generated: data.auto_generated,
      environments: [
        {
          id: data.environment.value,
          servers: data.environment.servers,
        },
      ],
    })
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/daemons/`)
  }

  useEffect(() => {
    if (daemons.success) {
      navigate(`/actions/${daemons.actionId}/`)
    }
    return () => {
      resetDaemonsData()
    }
  }, [daemons.success, daemons.actionId])

  const steppers: StepperDataProps<DaemonFormProps>[] = [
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
        <Steppers<DaemonFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={daemons.loading}
          error={daemons.error}
          success={daemons.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default DaemonForm
