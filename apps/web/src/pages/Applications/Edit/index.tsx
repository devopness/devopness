import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useApplications } from 'src/app/redux/applications'
import { useEnvironments } from 'src/redux/environments'

import { Container } from 'src/components/Forms'
import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'

import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import BuildAndDeployStep from './BuildAndDeployStep'

import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'
import useLocation from 'src/hooks/useLocation'

interface EditApplicationFormProps {
  root_directory: string
  public_directory: string
  entrypoint: string
  source_provider: {
    icon: string
    label: string
    value: {
      id: number
      provider: string
      user_id: number
      created_at: string
      updated_at: string
      provider_user_nickname: string
      provider_human_readable: string
    }
  }
  repository: { label: string; value: string }
  application_type: {
    label: string
    value: SdkModels.ApplicationType
  }
  name: string
  domain_name?: string
  environment: {
    label: string
    value: number
    servers: number[]
  }
  programming_language: {
    icon: string
    label: string
    value: {
      name: string
      language: string
      displayable_name: string
      engine_versions: { label: string; value: string }[]
      framework: string
      requires_daemon: false
    }
  }
  engine_version: { label: string; value: string }
  install_dependencies: {
    label: string
    value: boolean
    install_dependencies_dev: boolean
    install_dependencies_prod: boolean
  }
  run_type: { label: string; value: boolean }
  listening_address?: string
}

interface EditApplicationProps {
  projectId: string
  environmentId: string
  applicationId: string
}

const EditApplication = ({
  projectId,
  environmentId,
  applicationId,
}: EditApplicationProps) => {
  const [listSelectedServers, setListSelectedServers] = useState<number[]>([])
  const useFormMethods = useForm<EditApplicationFormProps>({ mode: 'onBlur' })
  const { navigate } = useLocation()

  const { openedEnvironment } = useEnvironments()
  const { openedApplication, updateApplication } = useApplications()

  const onSubmit = (formData: EditApplicationFormProps) => {
    const updateApplicationData: SdkModels.ApplicationUpdate = {
      id: Number(applicationId),
      project_id: Number(projectId),
      name: '',
      source_provider_id: formData.source_provider?.value?.id,
      type: formData.application_type?.value,
      repository: formData.repository?.value,
      default_branch: 'master',
      push_to_deploy: false,
      programming_language: formData.programming_language?.value?.language,
      framework: formData.programming_language?.value?.framework,
      engine_version: formData.engine_version?.value,
      root_directory: formData.root_directory,
      public_directory: formData.public_directory,
      entrypoint: formData.entrypoint,
      listening_address: formData.listening_address,
      deployments_keep: 1,
      install_dependencies_dev:
        formData.install_dependencies?.install_dependencies_dev,
      install_dependencies_prod:
        formData.install_dependencies?.install_dependencies_prod,
      requires_daemon: formData.run_type.value,
      environments: [
        {
          id: formData.environment.value,
          name: formData.environment.label,
          servers: formData.environment.servers,
        },
      ],
    }

    if (formData.application_type.value === SdkModels.ApplicationType.Web) {
      if (formData.domain_name) {
        updateApplicationData.domain_name = formData.domain_name
        updateApplicationData.name = formData.domain_name
      }
    } else {
      updateApplicationData.name = formData.name
    }

    updateApplication(updateApplicationData)
  }

  const onCancel = () => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/`
    )
  }

  const handleSelectedServers = (applicationData: SdkModels.Application) => {
    const applicationServers = applicationData.servers

    if (Array.isArray(applicationServers) && applicationServers.length > 0) {
      const listIndexServers = applicationServers.map(
        (server: SdkModels.Server) => server.id
      )
      setListSelectedServers(listIndexServers)
    }
  }

  useEffect(() => {
    if (openedApplication.success) {
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/${applicationId}/`
      )
    }
  }, [openedApplication.success])

  useEffect(() => {
    openedApplication.data && handleSelectedServers(openedApplication.data)
  }, [openedApplication.data])

  const steppers: StepperDataProps<EditApplicationFormProps>[] = [
    {
      label: 'Repository',
      component: <RepositoryStep />,
      validateFields: [
        'source_provider',
        'repository',
        'application_type',
        'domain_name',
        'name',
      ],
    },
    {
      label: 'Servers',
      component: (
        <EnvironmentServerStepUtils
          moduleName="Applications"
          openedEnvironment={openedEnvironment.data}
          listSelectedServers={listSelectedServers}
        />
      ),
      validateFields: ['environment'],
    },
    {
      label: 'Stack',
      component: <StackStep />,
      validateFields: [
        'programming_language',
        'engine_version',
        'install_dependencies',
      ],
    },
    {
      label: 'Structure',
      component: <StructureStep />,
      validateFields: ['root_directory', 'public_directory'],
    },
    {
      label: 'Build and deploy',
      component: <BuildAndDeployStep />,
      validateFields: [
        'build_command',
        'run_type',
        'entrypoint',
        'listening_address',
      ],
    },
  ]

  const externalStepValidation = (stepNumber: number) => {
    const formValues = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (
          formValues.environment !== null &&
          formValues.environment.servers.length === 0
        ) {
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
        <Steppers<EditApplicationFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={openedApplication.loading}
          error={openedApplication.error}
          success={openedApplication.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditApplication
