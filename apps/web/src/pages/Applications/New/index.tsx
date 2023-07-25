import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import type { EditApplicationFormProps } from '../Edit'
import BuildAndDeployStep from './BuildAndDeployStep'
import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import { Container, Steppers } from 'src/components/Forms'
import { useNotifications } from 'src/hooks/notification'
import type { SelectOption } from 'src/pages/Servers/New/New.types'
import useApplication from 'src/services/hooks/application'
import int from 'src/utils/int'

type ApplicationFormPageProps = {
  projectId: string
  environmentId: string
  navigate: NavigateFn
}

interface NewApplicationFormData
  extends Omit<
    EditApplicationFormProps,
    'repository' | 'install_dependencies'
  > {
  repository: SelectOption<SdkModels.RepositoryRelation>
  install_dependencies: SelectOption<{
    id: boolean
    install_dependencies_dev: boolean
    install_dependencies_prod: boolean
  }>
}

export default function ApplicationForm({
  projectId,
  environmentId,
  navigate,
}: ApplicationFormPageProps) {
  const { notifySuccess } = useNotifications()
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<NewApplicationFormData>({ mode: 'onBlur' })

  const { create: addApplication, isCreating } = useApplication(undefined)

  const onSubmit: SubmitHandler<NewApplicationFormData> = (formData) => {
    const newApplicationFormData: SdkModels.ApplicationEnvironmentCreate = {
      name: '',
      default_branch: 'master',
      deployments_keep: 1,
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
      install_dependencies_dev:
        formData.install_dependencies.value.install_dependencies_dev,
      install_dependencies_prod:
        formData.install_dependencies.value.install_dependencies_prod,
      requires_daemon: formData.run_type.value,
    }

    if (formData.application_type.value === 'web') {
      if (formData.domain_name) {
        newApplicationFormData.domain_name = formData.domain_name
        newApplicationFormData.name = formData.domain_name
      }
    } else {
      newApplicationFormData.name = formData.name
    }

    addApplication(
      int(environmentId),
      newApplicationFormData,
      ({ data: application }) => {
        navigate(
          path.join(
            '/',
            'projects',
            projectId,
            'environments',
            environmentId,
            'applications',
            String(application.id)
          )
        )
        notifySuccess(
          'Application added to project! Now you may configure pipelines and variable or just deploy it!'
        )
      },
      (error) => {
        setErrorData(error)
      }
    )
  }

  const backToProjects = () => {
    navigate('../')
  }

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
      validateFields: [
        'root_directory',
        'public_directory',
      ],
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
        'run_type',
        'entrypoint',
        'listening_address',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<NewApplicationFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={backToProjects}
          submitting={isCreating}
          error={errorData}
        />
      </FormProvider>
    </Container>
  )
}
