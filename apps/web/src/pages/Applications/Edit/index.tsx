import React, { useState } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { useNotifications } from 'src/hooks/notification'
import { MutateApplicationForm } from 'src/pages/Applications/Mutate'
import useApplication from 'src/services/hooks/application'
import int from 'src/utils/int'

interface EditApplicationPageProps {
  applicationId: string
}

function EditApplication() {
  const { applicationId } = useParams<EditApplicationPageProps>()
  const navigate = useNavigate()

  const applicationDetailsPath = path.join(location.pathname, '..')

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const { notifySuccess } = useNotifications()
  const {
    data: application,
    update: updateApplication,
    isUpdating,
    isLoading,
  } = useApplication(int(applicationId))

  const submitForm: Parameters<
    typeof MutateApplicationForm
  >[0]['submitForm'] = (formData) => {
    const updateApplicationData: SdkModels.ApplicationUpdate = {
      id: Number(applicationId),
      name: '',
      source_provider_id:
        formData.source_provider?.value !== 'redirect'
          ? formData.source_provider?.value.id
          : undefined,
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
      deployments_keep: application?.deployments_keep ?? 1,
      install_dependencies_command:
        formData.install_dependencies_command_custom ?? formData.install_dependencies_command?.value,
      build_command:
        formData.build_command_custom ?? formData.build_command?.value,
      requires_daemon: !!application?.requires_daemon,
    }

    if (formData.application_type.value === SdkModels.ApplicationType.Web) {
      if (formData.domain_name) {
        updateApplicationData.domain_name = formData.domain_name
        updateApplicationData.name = formData.domain_name
      }
    } else {
      updateApplicationData.name = formData.name
    }

    updateApplication(
      updateApplicationData,
      () => {
        navigate(applicationDetailsPath)
        notifySuccess(
          'Application changes was saved! Deploy it to apply the changes online!'
        )
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <MutateApplicationForm
      permission={`application:update`}
      submitForm={submitForm}
      onCancel={() => navigate(applicationDetailsPath)}
      isLoading={isLoading}
      isSubmitting={isUpdating}
      formError={formError}
      application={application}
    />
  )
}

export { EditApplication }
