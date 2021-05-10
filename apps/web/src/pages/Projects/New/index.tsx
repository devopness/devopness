import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider, useFormContext } from 'react-hook-form'

import { useProjects } from '../../../app/redux/projects'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

import { Container } from '../../../components/Forms'
import Steppers, { StepperDataProps } from '../../../components/Forms/Steppers'

import WelcomeProjectStep from './WelcomeProjectStep'
import ProjectStep from './ProjectStep'
import FormStep from './FormStep'

export interface ProjectFormProps {
  name: string
}

const ProjectForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)
  const { navigate } = useLocation()
  const [
    persistedOnboarding,
    setPersistedOnboarding,
  ] = usePersistedLocalStorage('on_boarding', 'false')

  const useFormMethods = useForm<ProjectFormProps>({ mode: 'onChange' })

  const {
    addProject,
    openedProject,
    projects,
    fetchProjects,
    resetProjects,
    resetProjectsError,
  } = useProjects()

  const { error, success } = projects

  const onBoarding = persistedOnboarding.includes('true')

  const onSubmit = (project: ProjectFormProps) => {
    const projectCreate: SdkModels.ProjectCreate = {
      name: project.name,
    }
    addProject(projectCreate)
    setSubmitting(true)
  }

  const onCancel = () => navigate('/projects/')

  useEffect(() => {
    setSubmitting(false)

    if (success) {
      const latestProjectListUpdate = projects.data

      if (latestProjectListUpdate.length > 0) {
        resetProjects()
        fetchProjects()
        navigate('/projects/')
      } else if (openedProject.data?.id) {
        navigate(`/projects/${openedProject.data.id}/environments`)
      }
    }
    return function clearErrors() {
      setPersistedOnboarding('false')
      error !== null && resetProjectsError()
    }
  }, [error, success])

  const steppers: StepperDataProps<ProjectFormProps>[] = [
    { label: 'Welcome', component: <WelcomeProjectStep />, validateFields: [] },
    { label: 'Project', component: <ProjectStep />, validateFields: [] },
    {
      label: 'Name',
      component: <FormStep useFormContext={useFormContext} />,
      validateFields: ['name'],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<ProjectFormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          disabledCancel={onBoarding}
          submitting={submitting}
          error={error}
          success={success}
        />
      </FormProvider>
    </Container>
  )
}

export default ProjectForm
