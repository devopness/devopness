import React, { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import BuildAndDeployStep from './BuildAndDeployStep'
import RepositoryStep from './RepositoryStep'
import StackStep from './StackStep'
import StructureStep from './StructureStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useApplication from 'src/services/hooks/application'
import int from 'src/utils/int'

export interface EditApplicationFormProps {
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

interface EditApplicationPageProps {
  projectId: string
  environmentId: string
  applicationId: string
  navigate: NavigateFn
}

export default function EditApplication({
  projectId,
  environmentId,
  applicationId,
  navigate,
}: EditApplicationPageProps) {
  const applicationDetailsPath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'applications',
    applicationId
  )
  const { notifySuccess } = useNotifications()
  const [
    errorData,
    setErrorData,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)
  const {
    data: application,
    update: updateApplication,
    isUpdating,
  } = useApplication(int(applicationId))

  const useFormMethods = useForm<EditApplicationFormProps>({
    mode: 'onBlur',
  })

  const onSubmit = (formData: EditApplicationFormProps) => {
    const updateApplicationData: SdkModels.ApplicationUpdate = {
      id: Number(applicationId),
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
        setErrorData(error)
      }
    )
  }

  const onCancel = () => {
    navigate(applicationDetailsPath)
  }

  const steppers: StepperDataProps<EditApplicationFormProps>[] = [
    {
      label: 'Repository',
      component: <RepositoryStep application={application} />,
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
      component: <StackStep application={application} />,
      validateFields: [
        'programming_language',
        'engine_version',
        'install_dependencies',
      ],
    },
    {
      label: 'Structure',
      component: <StructureStep application={application} />,
      validateFields: [
        'root_directory',
        'public_directory',
      ],
    },
    {
      label: 'Build and deploy',
      component: <BuildAndDeployStep application={application} />,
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
        <Steppers<EditApplicationFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isUpdating}
          error={errorData}
        />
      </FormProvider>
    </Container>
  )
}
