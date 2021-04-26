import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { SdkModels } from '@devopness/sdk-js'

import useLocation from 'src/hooks/useLocation'
import { useSSHKeys } from 'src/app/redux/ssh-keys'
import { useEnvironments } from 'src/redux/environments'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import BuildingStep from './BuildingStep'
import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'

interface SSHKeyFormProps {
  type: {
    label: string
    value: number
  }
  name: string
  public_key: string
  environment: {
    label: string
    value: number
    servers: Array<number>
  }
  to_os_user: string
}

interface SSHKeyProps {
  projectId: string
  environmentId: string
}

const SSHKeyForm = ({ projectId, environmentId }: SSHKeyProps) => {
  const useFormMethods = useForm<SSHKeyFormProps>({ mode: 'onBlur' })
  const { navigate } = useLocation()

  const { sshKeys, addSSHKeys, resetSSHKeysData } = useSSHKeys()
  const { openedEnvironment } = useEnvironments()

  const onSubmit = (data: SSHKeyFormProps) => {
    const sshkeyData: SdkModels.SshKeyCreate = {
      name: data.name,
      public_key: data.public_key,
      environments: [
        {
          id: data.environment.value,
          servers: data.environment.servers,
        },
      ],
    }

    addSSHKeys(sshkeyData)
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/ssh-keys/`)
  }

  useEffect(() => {
    if (sshKeys.success) {
      navigate(`/actions/${sshKeys.actionId}/`)
    }
    return () => {
      resetSSHKeysData()
    }
  }, [sshKeys.success])

  const steppers: StepperDataProps<SSHKeyFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: ['name', 'public_key', 'to_os_user'],
    },
    {
      label: 'Environment',
      component: (
        <EnvironmentServerStepUtils
          moduleName="SSH Keys"
          openedEnvironment={openedEnvironment.data}
        />
      ),
      validateFields: ['environment'],
    },
  ]

  const externalStepValidation = (stepNumber: number) => {
    const { environment }: string | any = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment?.servers.length === 0) {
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
        <Steppers<SSHKeyFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={sshKeys.loading}
          error={sshKeys.error}
          success={sshKeys.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default SSHKeyForm
