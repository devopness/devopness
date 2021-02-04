import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, FormProvider } from 'react-hook-form'

import { useProjects } from '../../../app/redux/projects'
import { useStaticData } from '../../../app/redux/static-data'
import { useServers } from '../../../redux/servers'
import { useEnvironments } from '../../../redux/environments'

import InstructionStep from './InstructionStep'
import EnvironmentStep from './EnvironmentStep'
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

const ServerForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [onboarding, setOnboarding] = useState<boolean>(false)
  const [environmentList, setEnvironmentList] = useState<SdkModels.Environment[]>([])
  const [providerList, setProviderList] = useState<SdkModels.Provider[]>([])

  const { openedProject, fetchProject } = useProjects()
  const {
    fetchServersByProjectId,
    servers,
    openedServer,
    addServerToProject,
    resetServersData,
    resetServersError,
    resetServersDone
  } = useServers()
  const { fetchEnvironmentsByProjectId, environments } = useEnvironments()
  const { fetchServerOptions, staticData } = useStaticData()

  const useFormMethods = useForm<ServerFormProps>({ mode: 'onBlur' })

  useFormError(servers.error, useFormMethods.setError, resetServersError, false)

  const onSubmit = (formData: ServerFormProps): void => {
    const serverCreateData: SdkModels.ServerCreate = {
      hostname: formData.hostname,
      ip_address: formData.ip_address,
      ssh_port: formData.ssh_port,
      blueprint: {
        services: [{ name: SdkModels.ServiceName.Supervisor }],
        validate_web_public_access: formData.validate_web_public_access.value
      },
      environments: [{ id: formData.environment.value }],
      provision_settings: {
        self_hosted: formData.self_hosted = formData.provider.value === 'self-hosted'
      }
    }

    addServerToProject(serverCreateData)

    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/servers/`)
  }

  const steppers = React.useMemo(() => [
    {
      label: 'Instruction',
      component: <InstructionStep key='instruction_step' />,
      fieldsRequired: []
    },
    {
      label: 'Environment',
      component: <EnvironmentStep
        key='environment_step'
        onboarding={onboarding}
        environments={environmentList}
      />,
      fieldsRequired: ['environment']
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
  ], [
    onboarding,
    environmentList,
    providerList
  ])

  useEffect(() => {
    setSubmitting(false)

    if (servers.success && openedServer.data?.id) {
      fetchProject(openedProject.data?.id)
      navigate(`/projects/${openedProject.data?.id}/servers/${openedServer.data?.id}/setup/`)
    }
  }, [
    servers.error,
    servers.success
  ])

  useEffect(() => {
    if (Array.isArray(servers.data)) {
      setOnboarding(servers.data.length === 0)
    }
    if (Array.isArray(environments.data)) {
      setEnvironmentList(environments.data)
    }
  }, [servers.data, environments.data])

  useEffect(() => {
    if (staticData.servers.providers !== null) {
      setProviderList(staticData.servers.providers)
    }
  }, [staticData.servers.providers])

  useEffect(() => {
    fetchServersByProjectId()
    fetchEnvironmentsByProjectId()
    fetchServerOptions()

    return () => {
      resetServersData()
      resetServersDone()
    }
  }, [])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          disabledCancel={onboarding}
          error={servers.error}
          success={servers.success}
        />
      </FormProvider>
    </Container>
  )
}

export default ServerForm
