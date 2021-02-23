import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, FormProvider } from 'react-hook-form'

import { useStaticData } from '../../../app/redux/static-data'
import { useServers } from '../../../redux/servers'
import { useEnvironments } from '../../../redux/environments'

import InstructionStep from './InstructionStep'
import CredentialStep from './CredentialStep'

import { Container, Steppers } from '../../../components/Forms'

import { useFormError } from '../../../hooks/useFormError'

interface ServerFormProps {
  environment: {
    label: string;
    value: number;
  };
  hostname: string;
  ip_address: string;
  ssh_port: number;
  validate_web_public_access: {
    label: string;
    value: boolean;
  };
  provider: {
    value: string;
  }
  self_hosted: boolean;
}

interface ServerProps {
  projectId: number;
  environmentId: number;
}

const ServerForm = ({ projectId, environmentId }: ServerProps) => {
  const [onboarding, setOnboarding] = useState<boolean>(false)
  const [providerList, setProviderList] = useState<SdkModels.Provider[]>([])

  const {
    openedServer,
    addServerToProject,
    resetServersError,
  } = useServers()
  const { fetchServerOptions, staticData } = useStaticData()
  const { openedEnvironment } = useEnvironments()

  const useFormMethods = useForm<ServerFormProps>({ mode: 'onBlur' })

  useFormError(openedServer.error, useFormMethods.setError, resetServersError, false)

  const onSubmit = (formData: ServerFormProps): void => {
    if (openedEnvironment.data !== null) {
      const serverCreateData: SdkModels.ServerCreate = {
        hostname: formData.hostname,
        ip_address: formData.ip_address,
        ssh_port: formData.ssh_port,
        blueprint: {
          services: [{ name: SdkModels.ServiceName.Supervisor }],
          validate_web_public_access: formData.validate_web_public_access.value
        },
        environments: [{ id: openedEnvironment.data.id }],
        provision_settings: {
          self_hosted: formData.provider.value === 'self-hosted'
        }
      }

      addServerToProject(serverCreateData)
    }
  }

  const onCancel = () => {
    navigate(`/projects/${projectId}/environments/${environmentId}/servers/`)
  }

  const steppers = [
    {
      label: 'Instruction',
      component: <InstructionStep key='instruction_step' />,
      fieldsRequired: []
    },
    {
      label: 'Credential',
      component: <CredentialStep
        key='credential_step'
        providers={providerList}
        onboarding={onboarding}
      />,
      fieldsRequired: [
        'provider',
        'hostname',
        'ip_address',
        'ssh_port',
        'validate_web_public_access'
      ]
    },
  ]

  useEffect(() => {
    if (openedServer.success && openedServer.data !== null) {
      navigate(`/projects/${projectId}/environments/${environmentId}/servers/${openedServer.data?.id}/setup/`)
    }
  }, [
    openedServer.error,
    openedServer.success
  ])

  useEffect(() => {
    if (openedEnvironment.data !== null) {
      const servers = openedEnvironment.data.servers
      setOnboarding((onboarding: boolean) => {
        if (Array.isArray(servers)) {
          return (servers.length === 0)
        }
        return onboarding
      })
    }
  }, [openedEnvironment.data])

  useEffect(() => {
    if (staticData.servers.providers !== null) {
      setProviderList(staticData.servers.providers)
    }
  }, [staticData.servers.providers])

  useEffect(() => {
    fetchServerOptions()
  }, [])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={openedServer.loading}
          disabledCancel={onboarding}
          error={openedServer.error}
          success={openedServer.success}
        />
      </FormProvider>
    </Container>
  )
}

export default ServerForm
