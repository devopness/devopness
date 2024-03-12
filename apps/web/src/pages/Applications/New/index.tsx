import React, { useState } from 'react'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { useNotifications } from 'src/hooks/notification'
import { MutateApplicationForm } from 'src/pages/Applications/Mutate'
import useApplication from 'src/services/hooks/application'
import int from 'src/utils/int'

type NewApplicationPageProps = {
  projectId: string
  environmentId: string
}

function NewApplication() {
  const { projectId, environmentId } = useParams<NewApplicationPageProps>()
  const navigate = useNavigate()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const { notifySuccess } = useNotifications()
  const { create: addApplication, isCreating } = useApplication(undefined)

  const submitForm: Parameters<
    typeof MutateApplicationForm
  >[0]['submitForm'] = (formData) => {
    const newApplicationFormData: SdkModels.ApplicationEnvironmentCreate = {
      name: '',
      default_branch: 'master',
      deployments_keep: 1,
      push_to_deploy: false,
      source_provider_id:
        formData.source_provider?.value !== 'redirect'
          ? formData.source_provider?.value.id
          : -1,
      type: formData.application_type.value,
      repository: formData.repository.value,
      programming_language: formData.programming_language.value.language,
      framework: formData.programming_language.value.framework,
      engine_version: formData.engine_version.value,
      root_directory: formData.root_directory,
      public_directory: formData.public_directory,
      entrypoint: formData.entrypoint,
      listening_address: formData.listening_address,
      install_dependencies_command:
        formData.install_dependencies_command_custom ?? formData.install_dependencies_command?.value,
      build_command:
        formData.build_command_custom ?? formData.build_command?.value,
      requires_daemon: false,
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
        setFormError(error)
      }
    )
  }

  return (
    <MutateApplicationForm
      permission={`application:create`}
      submitForm={submitForm}
      onCancel={() => navigate('../')}
      isSubmitting={isCreating}
      formError={formError}
    />
  )
}

export { NewApplication }
