import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormContext,
  useFormContext
} from 'react-hook-form'

import { useFormError } from 'app/hooks/useFormError'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'

import empty_servers from 'assets/images/servers_module.svg'

import {
  Container,
  Steppers,
} from '../../../components/Forms'

import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import BuildAndDeployStep from './BuildAndDeployStep'

import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'

const NewApplication = () => {
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({
    mode: 'onBlur',
    defaultValues: {
      'source_provider': null,
      'name': null,
      'repository': null,
      'engine_version': null,
      'programming_language': null,
      'root_directory': null,
      'public_directory': null,
      'entrypoint': null,
      'listening_address': null,
      'build_command': null,
      'install_dependence': null,
      'environment': null,
    }
  })

  const { openedProject } = useProjects()
  const {
    applications,
    addApplication,
    resetApplicationsError,
  } = useApplications()

  const { error, success } = applications

  useFormError(error, useFormMethods.setError, resetApplicationsError)

  const externalStepValidation = (stepNumber) => {
    const { environment } = useFormMethods.getValues()

    switch (stepNumber) {
      case 1:
        if (environment !== null && environment.servers.length === 0) {
          useFormMethods.setError('environment', 'empty', 'A environment must have at least one server checked.')
          useFormMethods.setError('servers', 'empty', 'You need to select a server!')
          return false
        }
        return true
      default:
        return true
    }
  }

  const onSubmit = (data) => {
    const newApplicationData = {
      'source_provider_id': data.source_provider?.value?.id,
      'name': data.name,
      'type': data.application_type?.value,
      'repository': data.repository?.value?.full_name,
      'default_branch': 'master',
      'push_to_deploy': false,
      'programming_language': data.programming_language?.value?.language,
      'engine_version': data.engine_version?.value,
      'framework': data.programming_language?.value?.framework,
      'app_directory': '',
      'root_directory': data.root_directory,
      'public_directory': data.public_directory,
      'entrypoint': data.entrypoint,
      'listening_address': data.listening_address,
      'build_command': data.build_command,
      'deployments_keep': 1,
      'install_dependencies_dev': data.install_dependence?.install_dependencies_dev,
      'install_dependencies_prod': data.install_dependence?.install_dependencies_prod,
      'project_id': 0,
      'environments': [
        {
          'id': data.environment?.value,
          'name': data.environment?.label,
          'servers': data.environment?.servers
        }
      ]
    }

    if (data.application_type?.value === 'web') {
      newApplicationData.domain_name = data.name
    }

    addApplication(newApplicationData)
    setSubmitting(true)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/applications/`)
  }

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      navigate(`/projects/${openedProject.id}/applications/`)
    }
  }, [error, success])

  const steppers = [
    {
      label: 'Repository',
      component: <RepositoryStep
        useFormContext={useFormContext}
        headerTitle='Connect your code!'
        headerSubTitle={`
          To create an application on devopness you need to grant access
          to your code provider account with the desired repository of your solution.
        `}
      />,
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
        useFormContext={useFormContext}
        headerTitle='In which environment will this application be available?'
        headerSubTitle='Select at least one server for the chosen environment'
        skeletonImage={empty_servers}
      />,
      fieldsRequired: ['environment']
    },
    {
      label: 'Stack',
      component: <StackStep
        useFormContext={useFormContext}
        headerTitle='What technologies your application is built on?'
        headerSubTitle={`
          Enter the name and technological specifications of
          your application and Devopness will provide the setup
          on the servers where the application will be available.
        `}
      />,
      fieldsRequired: [
        'programming_language',
        'engine_version',
        'install_dependence',
      ]
    },
    {
      label: 'Structure',
      component: <StructureStep
        useFormContext={useFormContext}
        headerTitle={`Define your repository's directory layout!`}
        headerSubTitle={`
          Here you can define the directory structure to contemplate
          the specifics that your deployment and public files may need.
        `}
      />,
      fieldsRequired: ['public_directory']
    },
    {
      label: 'Build and deploy',
      component: <BuildAndDeployStep
        useFormContext={useFormContext}
        headerTitle='Assemble and Kick-off settings'
        headerSubTitle='Inform how to gather and build the resources into your application to start it in the way you want it.'
      />,
      fieldsRequired: [
        'run_type',
        'build_command',
        'entrypoint',
      ]
    }
  ]

  return (
    <Container noTopMargin>
      <FormContext {...useFormMethods}>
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
      </FormContext>
    </Container>
  )
}

export default NewApplication
