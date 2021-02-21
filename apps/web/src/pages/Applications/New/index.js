import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'

import { useFormError } from 'src/hooks/useFormError'

import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'

import {
  Container,
  Steppers,
} from '../../../components/Forms'

import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import BuildAndDeployStep from './BuildAndDeployStep'

import EnvironmentStepUtils from '../../../utils/EnvironmentStepUtils'
import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

const NewApplication = () => {
  const [submitting, setSubmitting] = useState(false)

  const useFormMethods = useForm({ mode: 'onBlur' })

  const { openedProject } = useProjects()
  const {
    openedApplication,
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

  const onSubmit = (data) => {
    const newApplicationData = {
      source_provider_id: data.source_provider?.value?.id,
      name: data.name,
      type: data.application_type?.value,
      repository: data.repository?.value?.full_name,
      default_branch: 'master',
      push_to_deploy: false,
      programming_language: data.programming_language?.value?.language,
      framework: data.programming_language?.value?.framework,
      engine_version: data.engine_version?.value,
      app_directory: '',
      root_directory: data.root_directory,
      public_directory: data.public_directory,
      entrypoint: data.entrypoint,
      listening_address: data.listening_address,
      build_command: data.build_command,
      deployments_keep: 1,
      install_dependencies_dev: data.install_dependence?.install_dependencies_dev,
      install_dependencies_prod: data.install_dependence?.install_dependencies_prod,
      project_id: 0,
      requires_daemon: data.run_type.value,
      environments: [
        {
          id: data.environment?.value,
          name: data.environment?.label,
          servers: data.environment?.servers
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
    navigate(`/projects/${openedProject.data?.id}/applications/`)
  }

  useEffect(() => {
    if (success && openedApplication.data) {
      navigate(`/projects/${openedProject.data?.id}/applications/${openedApplication.data.id}/`)
    }
    setSubmitting(false)
  }, [error, success, openedApplication.data])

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
        skeletonImage={EMPTY_SERVERS}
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
        'build_command',
        'run_type',
        'entrypoint',
      ]
    }
  ]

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

export default NewApplication
