import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import {
  useForm,
  FormProvider,
  useFormContext
} from 'react-hook-form'

import { useProjects } from '../../../app/redux/projects'

import { useFormError } from '../../../app/hooks/useFormError'

import { Container, Steppers } from '../../../components/Forms'

import WelcomeProjectStep from './WelcomeProjectStep'
import ProjectStep from './ProjectStep'
import FormStep from './FormStep'

export interface ProjectFormProps {
  name: string;
}

const ProjectForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const useFormMethods = useForm<ProjectFormProps>({ mode: 'onChange' })

  const {
    addProject,
    projects,
    resetProjects,
    resetProjectsError
  } = useProjects()

  const { error, success } = projects

  useFormError(error, useFormMethods.setError, resetProjectsError, false)

  const onSubmit = (project: ProjectFormProps) => {
    const projectCreate: SdkModels.ProjectCreate = {
      name: project.name,
    }
    addProject(projectCreate)
    setSubmitting(true)
  }

  const onCancel = () => {
    if (projects.data?.length) {
      navigate('/projects/')
    } else {
      navigate('/onboarding/')
    }
  }

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      resetProjects()
      navigate('/projects/')
    }
  }, [error, success])

  const steppers = [
    { label: 'Welcome', component: <WelcomeProjectStep />, fieldsRequired: [] },
    { label: 'Project', component: <ProjectStep />, fieldsRequired: [] },
    {
      label: 'Name',
      component: <FormStep useFormContext={useFormContext} />,
      fieldsRequired: ['name']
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
        />
      </FormProvider>
    </Container>
  )
}

export default ProjectForm
