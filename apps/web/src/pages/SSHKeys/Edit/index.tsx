import React, { useEffect, useState } from 'react'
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
  sshKeyId: string
  navigate: NavigateFn
}

const SSHKeyForm = ({ navigate }: SSHKeyProps) => {
  const useFormMethods = useForm<SSHKeyFormProps>({ mode: 'onBlur' })

  const { sshKeys, updateSSHKeys, resetSSHKeysData, openedSSHKey } =
    useSSHKeys()

  const [
    listSelectedServers,
    setListSelectedServers,
  ] = useState<number[]>([])
  const returnToSshKey = () => navigate('../')

  const onSubmit: SubmitHandler<SSHKeyFormProps> = (data) => {
    const sshkeyData: SdkModels.SshKeyUpdate = {
      id: openedSSHKey.data.id,
      name: data.name,
    }

    updateSSHKeys(openedSSHKey.data.id, sshkeyData)
  }

  const onCancel = () => returnToSshKey()

  const handleSelectedServers = (sshKeyData: SdkModels.Application) => {
    const sshKeyServers = sshKeyData.servers

    if (Array.isArray(sshKeyServers) && sshKeyServers.length > 0) {
      const listIndexServers = sshKeyServers.map((server) => server.id)
      setListSelectedServers(listIndexServers)
    }
  }

  useEffect(() => {
    openedSSHKey.data && handleSelectedServers(openedSSHKey.data)
  }, [
    openedSSHKey.data,
  ])

  useEffect(() => {
    if (sshKeys.success) {
      returnToSshKey()
    }

    return () => {
      resetSSHKeysData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    sshKeys.success,
  ])

  const steppers: StepperDataProps<SSHKeyFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: [
        'name',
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
