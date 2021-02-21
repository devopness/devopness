import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { useFormError } from '../../../hooks/useFormError'

import { useProjects } from '../../../app/redux/projects'
import { useApplications } from '../../../app/redux/applications'

import { Container, Steppers } from '../../../components/Forms'

import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import BuildAndDeployStep from './BuildAndDeployStep'

import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'
import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

interface FormProps {
  root_directory: string;
  public_directory: string;
  entrypoint: string;
  source_provider: {
    icon: string;
    label: string;
    value: {
      id: number;
      provider: string;
      user_id: number;
      created_at: string;
      updated_at: string;
      provider_user_nickname: string;
      provider_human_readable: string;
    };
  };
  repository: { label: string; value: string; };
  application_type: {
    label: string;
    value: SdkModels.ApplicationType;
  };
  name: string;
  domain_name?: string;
  environment: {
    label: string;
    value: number;
    servers: number[]
  };
  programming_language: {
    icon: string;
    label: string;
    value: {
      name: string;
      language: string;
      displayable_name: string;
      engine_versions: { label: string; value: string; }[];
      framework: string;
      requires_daemon: false;
    }
  };
  engine_version: { label: string; value: string; };
  install_dependencies: {
    label: string;
    value: boolean;
    install_dependencies_dev: boolean;
    install_dependencies_prod: boolean;
  };
  run_type: { label: string; value: boolean; };
  listening_address?: string;
}

const EditApplication = () => {
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const {
    applications,
    openedApplication,
    updateApplication,
    resetApplicationsError,
  } = useApplications()

  const { error, success } = applications

  useFormError(error, useFormMethods.setError, resetApplicationsError)

  const externalStepValidation = (stepNumber: number) => {
    const { environment } = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
          useFormMethods.setError('environment', {
            type: 'manual',
            message: 'A environment must have at least one server checked.'
          })
          useFormMethods.setError('servers', {
            type: 'manual',
            message: 'You need to select a server!'
          })
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (formData: FormProps) => {
    const updateApplicationData: SdkModels.ApplicationUpdate = {
      id: openedApplication.data?.id,
      project_id: openedApplication.data?.project_id,
      name: formData.name,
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
      listening_address: formData?.listening_address,
      deployments_keep: 1,
      install_dependencies_dev: formData.install_dependencies?.install_dependencies_dev,
      install_dependencies_prod: formData.install_dependencies?.install_dependencies_prod,
      requires_daemon: formData.run_type.value,
      environments: [
        {
          id: formData.environment?.value,
          name: formData.environment?.label,
          servers: formData.environment?.servers
        }
      ]
    }

    if (formData.application_type?.value === SdkModels.ApplicationType.Web) {
      updateApplicationData.domain_name = formData.name
    }

    updateApplication(updateApplicationData)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data.id}/`)
  }

  const handleSetDefaultValues = () => {
    const applicationData: SdkModels.Application = openedApplication.data

    if (applicationData?.environments?.length) {
      const environment = applicationData.environments[0]
      const environmentStep = {
        label: environment.name,
        value: environment.id,
        servers: applicationData.servers?.map((server: SdkModels.Server) => (server.id)),
      }

      useFormMethods.setValue('environment', environmentStep)
    }
  }

  const steppers = [
    {
      label: 'Repository',
      component: <RepositoryStep />,
      fieldsRequired: [
        'source_provider',
        'repository',
        'application_type',
        'name',
      ]
    },
    {
      label: 'Environment',
      component: <EnvironmentStepUtils
        headerTitle='In which environment will this application be available?'
        headerSubTitle='Select at least one server for the chosen environment'
        skeletonImage={EMPTY_SERVERS}
        disabledTable={submitting}
        disableSelect
      />,
      fieldsRequired: ['environment']
    },
    {
      label: 'Stack',
      component: <StackStep />,
      fieldsRequired: [
        'programming_language',
        'engine_version',
        'install_dependencies',
      ]
    },
    {
      label: 'Structure',
      component: <StructureStep />,
      fieldsRequired: ['public_directory']
    },
    {
      label: 'Build and deploy',
      component: <BuildAndDeployStep />,
      fieldsRequired: [
        'run_type',
        'entrypoint',
      ]
    }
  ]

  useEffect(() => {
    if (openedApplication.data) {
      handleSetDefaultValues()
    }
  }, [openedApplication.data])

  useEffect(() => {
    if (success && openedApplication.data?.id) {
      navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data.id}/`)
    }
    setSubmitting(false)
  }, [error, success])

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={() => onCancel()}
          submitting={submitting}
          error={error}
          success={success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

export default EditApplication
