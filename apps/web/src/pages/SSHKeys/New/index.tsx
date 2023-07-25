import React, { useEffect } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'

import { Container } from '../../../components/Forms'
import type { StepperDataProps } from '../../../components/Forms/Steppers'
import Steppers from '../../../components/Forms/Steppers'
import BuildingStep from './BuildingStep'
import { useSSHKeys } from 'src/app/redux/ssh-keys'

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
  navigate: NavigateFn
}

const SSHKeyForm = ({ environmentId, navigate }: SSHKeyProps) => {
  const useFormMethods = useForm<SSHKeyFormProps>({ mode: 'onBlur' })

  const { sshKeys, addSSHKeys, resetSSHKeysData } = useSSHKeys()

  const returnToSshKeys = () => navigate('../')

  const onSubmit: SubmitHandler<SSHKeyFormProps> = (data) => {
    const sshkeyData: SdkModels.SshKeyEnvironmentCreate = {
      name: data.name,
      public_key: data.public_key,
    }

    addSSHKeys(environmentId, sshkeyData)
  }

  const onCancel = () => returnToSshKeys()

  useEffect(() => {
    if (sshKeys.success) {
      returnToSshKeys()
    }
    return () => {
      resetSSHKeysData()
    }
  }, [
    sshKeys.success,
  ])

  const steppers: StepperDataProps<SSHKeyFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'name',
        'public_key',
        'to_os_user',
      ],
    },
  ]

  const externalStepValidation = (stepNumber: number) => {
    const { environment }: SSHKeyFormProps = useFormMethods.getValues()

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
