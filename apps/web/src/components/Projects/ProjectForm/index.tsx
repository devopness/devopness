import { useState } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import { useNotifications } from 'src/hooks/notification'
import useProject from 'src/services/hooks/project'

import FormStep from './FormStep'

interface ProjectFormData {
  name: string
}

interface ProjectFormProps {
  /** Organization URL slug; project is created in this org. */
  urlSlug: string
}

function ProjectForm({ urlSlug }: ProjectFormProps) {
  const navigate = useNavigate()
  const { triggerNotification } = useNotifications()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<ProjectFormData>({
    mode: 'onChange',
  })

  const { add, isSubmitting: submitting } = useProject()

  const onSubmit = (project: ProjectFormData) => {
    const projectCreate: Parameters<typeof add>[0] = {
      name: project.name,
      organizationId: urlSlug,
    }

    const onSuccess: Parameters<typeof add>[1] = (response) => {
      const projectId = response.data.id

      Analytics.trackActionEvent('Resource Operation', {
        name: 'project',
        operation: 'create',
        id: projectId,
        provider_name: 'Devopness',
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

    navigate({ to: '/@{$urlSlug}/projects', params: { urlSlug } })
  }

  const navigateToTheProject = (projectId: number) => {
    navigate({
      to: '/projects/$projectId/environments',
      params: { projectId },
    })
  }

  const steppers: StepperDataProps<ProjectFormData>[] = [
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
        <Steppers<ProjectFormData>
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

export { ProjectForm }
export type { ProjectFormData, ProjectFormProps }
