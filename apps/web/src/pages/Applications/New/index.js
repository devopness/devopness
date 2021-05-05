import React, { useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import PropTypes from 'prop-types'

import { useApplications } from 'app/redux/applications'
import { useEnvironments } from 'src/redux/environments'

import { Container, Steppers } from 'src/components/Forms'

import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import BuildAndDeployStep from './BuildAndDeployStep'

import EnvironmentServerStepUtils from 'src/utils/EnvironmentServerStepUtils'
import useLocation from 'src/hooks/useLocation'

const ApplicationForm = ({ projectId, environmentId }) => {
  const useFormMethods = useForm({ mode: 'onBlur' })
  const { navigate } = useLocation()
  const { applications, addApplication } = useApplications()
  const { openedEnvironment } = useEnvironments()

  const onSubmit = (formData) => {
    const newApplicationformData = {
      name: '',
      default_branch: 'master',
      app_directory: '',
      deployments_keep: 1,
      project_id: projectId,
      push_to_deploy: false,
      source_provider_id: formData.source_provider.value.id,
      type: formData.application_type.value,
      repository: formData.repository.value.full_name,
      programming_language: formData.programming_language.value.language,
      framework: formData.programming_language.value.framework,
      engine_version: formData.engine_version.value,
      root_directory: formData.root_directory,
      public_directory: formData.public_directory,
      entrypoint: formData.entrypoint,
      listening_address: formData.listening_address,
      build_command: formData.build_command,
      install_dependencies_dev:
        formData.install_dependencies.install_dependencies_dev,
      install_dependencies_prod:
        formData.install_dependencies.install_dependencies_prod,
      requires_daemon: formData.run_type.value,
      environments: [
        {
          id: formData.environment.value,
          name: formData.environment.label,
          servers: formData.environment.servers,
        },
      ],
    }

    if (formData.application_type.value === 'web') {
      if (formData.domain_name) {
        newApplicationformData.domain_name = formData.domain_name
        newApplicationformData.name = formData.domain_name
      }
    } else {
      newApplicationformData.name = formData.name
    }
    addApplication(projectId, newApplicationformData)
  }

  const onCancel = () => {
    navigate(
      `/projects/${projectId}/environments/${environmentId}/applications/`
    )
  }

  useEffect(() => {
    if (applications.success) {
      navigate(
        `/projects/${projectId}/environments/${environmentId}/applications/`
      )
    }
  }, [applications.success])

  const steppers = [
    {
      label: 'Repository',
      component: (
        <RepositoryStep
          headerTitle="Connect your code!"
          headerSubTitle={`
          To create an application on devopness you need to grant access
          to your code provider account with the desired repository of your solution.
        `}
        />
      ),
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
        />
      ),
      validateFields: ['environment'],
    },
    {
      label: 'Stack',
      component: (
        <StackStep
          headerTitle="What technologies your application is built on?"
          headerSubTitle={`
          Enter the name and technological specifications of
          your application and Devopness will provide the setup
          on the servers where the application will be available.
        `}
        />
      ),
      validateFields: [
        'programming_language',
        'engine_version',
        'install_dependencies',
      ],
    },
    {
      label: 'Structure',
      component: (
        <StructureStep
          headerTitle={`Define your repository's directory layout!`}
          headerSubTitle={`
          Here you can define the directory structure to contemplate
          the specifics that your deployment and public files may need.
        `}
        />
      ),
      validateFields: ['root_directory', 'public_directory'],
    },
    {
      label: 'Build and deploy',
      component: (
        <BuildAndDeployStep
          headerTitle="Assemble and Kick-off settings"
          headerSubTitle="Inform how to gather and build the resources into your application to start it in the way you want it."
        />
      ),
      validateFields: [
        'build_command',
        'run_type',
        'entrypoint',
        'listening_address',
      ],
    },
  ]

  const externalStepValidation = (stepNumber) => {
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
        <Steppers
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={applications.loading}
          error={applications.error}
          success={applications.success}
          externalStepValidation={externalStepValidation}
        />
      </FormProvider>
    </Container>
  )
}

ApplicationForm.propTypes = {
  projectId: PropTypes.string,
  environmentId: PropTypes.string,
}

export default ApplicationForm
