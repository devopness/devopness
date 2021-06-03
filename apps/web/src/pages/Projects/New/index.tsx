import React, { useState, useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm, FormProvider } from 'react-hook-form'

import { useProjects } from 'src/app/redux/projects'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

import { Label, Input, Container, Button } from 'src/components/Forms'

import Steppers, { StepperDataProps } from 'src/components/Forms/Steppers'

import WelcomeProjectStep from './WelcomeProjectStep'
import ProjectHearder from './ProjectHearder'
import FormStep from './FormStep'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

export interface ProjectFormProps {
  name: string
}

const ProjectForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)
  const { navigate } = useLocation()
  const [persistedProjectOnboarding] = usePersistedLocalStorage(
    '@project_on_boarding',
    'false'
  )

  const useFormMethods = useForm<ProjectFormProps>({ mode: 'onChange' })

  const {
    addProject,
    fetchProject,
    openedProject,
    projects,
    resetProjectsError,
  } = useProjects()

  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const onSubmit = (project: ProjectFormProps) => {
    const projectCreate: SdkModels.ProjectCreate = {
      name: project.name,
    }
    addProject(projectCreate)
    setSubmitting(true)
  }

  const navigateToProjects = () => navigate('../')

  const navigateToTheProjectEnvironments = (
    projectId: number,
    environmentId: number
  ) => {
    navigate(`../${projectId}/environments/${environmentId}/edit`)
  }

  useEffect(() => {
    /**
     * TO DO: remove this extra call to to `GET /projects/{id}` as it will no longer be needed once API starts returning `environments` in the `POST /projects` response
     * */
    if (openedProject.data) {
      const project = openedProject.data
      const [firstEnvironment] = project.environments

      navigateToTheProjectEnvironments(project.id, firstEnvironment.id)
    }
  }, [openedProject.data])

  useEffect(() => {
    setSubmitting(false)

    if (projects.data && projects.success) {
      if (projectOnBoarding) {
        const [firstProject] = projects.data
        /**
         * TO DO: remove this extra call to to `GET /projects/{id}` as it will no longer be needed once API starts returning `environments` in the `POST /projects` response
         * */
        fetchProject(firstProject.id)
      } else {
        navigateToProjects()
      }
    }
  }, [projects.loading, projects.error, projects.success])

  useEffect(() => {
    return () => {
      projects.error !== null && resetProjectsError()
    }
  }, [])

  const steppers: StepperDataProps<ProjectFormProps>[] = [
    {
      label: 'Welcome',
      component: <WelcomeProjectStep />,
      validateFields: [],
    },
    {
      label: 'Project',
      component: <FormStep />,
      validateFields: ['name'],
    },
  ]

  return (
    <Container noTopMargin={projectOnBoarding}>
      {projectOnBoarding && (
        <FormProvider {...useFormMethods}>
          <Steppers<ProjectFormProps>
            useFormMethods={useFormMethods}
            steppersData={steppers}
            onSubmit={onSubmit}
            onCancel={navigateToProjects}
            disabledCancel={projectOnBoarding}
            hiddenCancelButton={projectOnBoarding}
            submitting={submitting}
            error={projects.error}
            success={projects.success}
          />
        </FormProvider>
      )}
      {!projectOnBoarding && (
        <form onSubmit={useFormMethods.handleSubmit(onSubmit)}>
          <ProjectHearder />
          <Label value="Project name" />
          <Input
            key="project_name"
            name="name"
            type="text"
            error={useFormMethods.formState.errors?.name}
            inputref={useFormMethods.register({ required: true })}
          />
          <GridButtons>
            <CancelButton>
              <Button
                type="button"
                buttonType="outlinedSecondary"
                onClick={navigateToProjects}
                disabled={submitting}
              >
                CANCEL
              </Button>
            </CancelButton>
            <ConfirmButton>
              <Button type="submit" disabled={submitting} loading={submitting}>
                CONFIRM
              </Button>
            </ConfirmButton>
          </GridButtons>
        </form>
      )}
    </Container>
  )
}

export default ProjectForm
