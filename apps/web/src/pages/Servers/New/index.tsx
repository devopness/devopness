import React, { useEffect, useMemo, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, FormContext, useFormContext } from 'react-hook-form'

import { useProjects } from '../../../app/redux/projects'
import { useStaticData } from '../../../app/redux/static-data'
import { useServers } from '../../../redux/servers'
import { useEnvironments } from '../../../app/redux/environments'

import InstructionStep from './InstructionStep'
import EnvironmentStep from './EnvironmentStep'
import CredentialStep from './CredentialStep'

import { Container, Steppers } from '../../../components/Forms'

import { useFormError } from '../../../app/hooks/useFormError'

interface ServerFormProps {
  environment: {
    label: string;
    value: number;
  };
  provider: {
    label: string;
    value: SdkModels.ServerBlueprintProviderEnum;
  };
  hostname: string;
  ip_address: string;
  ssh_port: number;
  validate_web_public_access: {
    label: string;
    value: boolean;
  };
}

const ServerForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)
  const [onboarding, setOnboarding] = useState<boolean>(true)
  const [environmentList, setEnvironmentList] = useState<SdkModels.Environment[]>([])
  const [providerList, setProviderList] = useState<SdkModels.Provider[]>([])

  const { openedProject } = useProjects()
  const {
    fetchServersByProjectId,
    servers,
    openedServer,
    createServer,
    resetServers
  } = useServers()
  const { fetchEnvironmentsByProjectId, environments, } = useEnvironments()
  const { fetchServerOptions, staticData } = useStaticData()

  const useFormMethods = useForm<ServerFormProps>({ mode: 'onBlur' })

  const { error, success } = servers

  useFormError(error, useFormMethods.setError, () => { }, false)

  const onSubmit = (formData: ServerFormProps): void => {
    const isEnvironmentOnboarding = formData.environment.value === 0

    const serverCreateData: SdkModels.ServerCreate = {
      hostname: formData.hostname,
      ip_address: formData.ip_address,
      ssh_port: formData.ssh_port,
      blueprint: {
        services: [{ name: SdkModels.ServiceName.Supervisor }],
        provider: formData.provider.value,
        validate_web_public_access: formData.validate_web_public_access.value
      },
      environments: isEnvironmentOnboarding ? [] : [{ id: formData.environment.value }]
    }

    createServer(serverCreateData)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/servers/`)
  }

  const steppers = [
    {
      label: 'Instruction',
      component: <InstructionStep
        key='instruction_step'
        useFormContext={useFormContext}
      />,
      fieldsRequired: []
    },
    {
      label: 'Environment',
      component: <EnvironmentStep
        key='environment_step'
        useFormContext={useFormContext}
        onboarding={onboarding}
        environments={environmentList}
      />,
      fieldsRequired: ['environment']
    },
    {
      label: 'Credential',
      component: <CredentialStep
        key='credential_step'
        useFormContext={useFormContext}
        providers={providerList}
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
    setSubmitting(false)

    if (success && openedServer.data?.id) {
      navigate(`/projects/${openedProject.id}/servers/${openedServer.data?.id}/setup/`)
    }
  }, [error, success])

  useMemo(() => {
    if (servers.data) {
      const hasServers = servers.data?.length === 0
      setOnboarding(hasServers)
    }
  }, [servers.data])

  useMemo(() => {
    if (environments.data !== null) {
      setEnvironmentList(environments.data)
    }
  }, [environments.data])

  useMemo(() => {
    if (staticData.servers.providers !== null) {
      setProviderList(staticData.servers.providers)
    }
  }, [staticData.servers.providers])

  useEffect(() => {
    fetchServersByProjectId()
    fetchEnvironmentsByProjectId()
    fetchServerOptions()

    return () => {
      resetServers()
    }
  }, [])

  return (
    <Container noTopMargin>
      <FormContext {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          disabledCancel={onboarding}
          error={error}
          success={success}
        />
      </FormContext>
    </Container>
  )
}

export default React.memo(ServerForm)
