import React, { useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'
import BuildingStep from './BuildingStep'
import { useSSHKeys } from 'src/app/redux/ssh-keys'
import useLocation from 'src/hooks/useLocation'
import { useEnvironments } from 'src/redux/environments'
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
  sshKeyId: string
}

const SSHKeyForm = ({ projectId, environmentId, sshKeyId }: SSHKeyProps) => {
  const useFormMethods = useForm<SSHKeyFormProps>({ mode: 'onBlur' })
  const { navigate } = useLocation()

  const { sshKeys, updateSSHKeys, resetSSHKeysData, openedSSHKey } =
    useSSHKeys()
  const { openedEnvironment } = useEnvironments()

  const [listSelectedServers, setListSelectedServers] = useState<number[]>([])

  const onSubmit = (data: SSHKeyFormProps) => {
    const sshkeyData: SdkModels.SshKeyUpdate = {
      id: openedSSHKey.data.id,
      name: data.name,
      environments: [
        {
          id: data.environment.value,
          servers: data.environment.servers,
        },
      ],
    }

    updateSSHKeys(openedSSHKey.data.id, sshkeyData)
  }

  const onCancel = () => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/ssh-keys/${sshKeyId}`
    )
  }

  const handleSelectedServers = (sshKeyData: SdkModels.Application) => {
    const sshKeyServers = sshKeyData.servers

    if (Array.isArray(sshKeyServers) && sshKeyServers.length > 0) {
      const listIndexServers = sshKeyServers.map((server) => server.id)
      setListSelectedServers(listIndexServers)
    }
  }

  useEffect(() => {
    openedSSHKey.data && handleSelectedServers(openedSSHKey.data)
  }, [openedSSHKey.data])

  useEffect(() => {
    if (sshKeys.success) {
      navigate(`/actions/${sshKeys.actionId}/`)
    }

    return () => {
      resetSSHKeysData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sshKeys.success])

  const steppers: StepperDataProps<SSHKeyFormProps>[] = [
    {
      label: 'Building',
      component: <BuildingStep />,
      validateFields: ['name'],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="SSH keys"
          openedEnvironment={openedEnvironment.data}
          listSelectedServers={listSelectedServers}
        />
      ),
      validateFields: ['environment'],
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
