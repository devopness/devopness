import React, { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@reach/router'
import path from 'path'

import FormStep from './FormStep'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useProject from 'src/services/hooks/project'

interface ProjectFormProps {
  name: string
}

function ProjectForm() {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<ProjectFormProps>({ mode: 'onChange' })

  const { add, isSubmitting: submitting } = useProject()

  const onSubmit = (project: ProjectFormProps) => {
    const projectCreate: SdkModels.ProjectCreate = {
      name: project.name,
    }

    const onSuccess: Parameters<typeof add>[1] = (response) => {
      const projectId = response.data.id
      const firstEnvironmentId = response.data.environments[0].id

      Analytics.trackActionEvent('Resource Operation', {
        name: 'server',
        operation: 'create',
        id: projectId,
        provider_name: 'Devopness',
      })
      Analytics.trackActionEvent('Resource Operation', {
        name: 'environment',
        provider_name: 'Devopness',
        id: firstEnvironmentId,
        operation: 'create',
      })

      triggerNotification({
        resourceType: 'project',
        operation: 'add',
      })
      navigateToTheProject(projectId)
    }
    const onError: Parameters<typeof add>[2] = (err) => {
      setFormError(err)
    }

    add(projectCreate, onSuccess, onError)
  }

  const navigateToProjects = () => {
    Analytics.trackActionEvent('Form Event', {
      event_name: 'Cancel Form',
      step_name: 'Add Project',
    })

    navigate('../')
  }

  const navigateToTheProject = (projectId: number) => {
    navigate(path.join('/projects', projectId.toString()))
  }

  const steppers: StepperDataProps<ProjectFormProps>[] = [
    {
      label: 'Project',
      component: <FormStep />,
      validateFields: [
        'name',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<ProjectFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={navigateToProjects}
          submitting={submitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export default ProjectForm
export type { ProjectFormProps }
