import React, { useState, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkModels, SdkExceptions } from '@devopness/sdk-js'

import FormStep from './FormStep'
import ProjectHearder from './ProjectHearder'
import { GridButtons, CancelButton, ConfirmButton } from './styled'
import WelcomeProjectStep from './WelcomeProjectStep'
import { useProjects } from 'src/app/redux/projects'
import { Label, Input, Container, Button, Alert } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { Analytics } from 'src/helpers/Analytics'
import useFormError from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

export interface ProjectFormProps {
  name: string
}

function ProjectForm() {
  const [
    submitting,
    setSubmitting,
  ] = useState<boolean>(false)
  const { navigate } = useLocation()
  const [
    formErrors,
    setFormErrors,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const [
    persistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')

  const useFormMethods = useForm<ProjectFormProps>({ mode: 'onChange' })

  const { addProject, openedProject, resetOpenedProject } = useProjects()

  const fieldList: string[] = Object.keys(useFormMethods.getValues())
  useFormError(
    openedProject.error,
    useFormMethods.setError,
    fieldList,
    resetOpenedProject
  )

  const projectOnBoarding = persistedProjectOnboarding.includes('true')

  const onSubmit = (project: ProjectFormProps) => {
    const projectCreate: SdkModels.ProjectCreate = {
      name: project.name,
    }
    addProject(projectCreate)
    setSubmitting(true)
  }

  const navigateToProjects = () => {
    Analytics.trackActionEvent('Form Event', {
      event_name: 'Cancel Form',
      step_name: 'Add Project',
    })
    navigate('../')
  }

  const navigateToTheProjectEnvironments = (
    projectId: number,
    environmentId: number
  ) => {
    navigate(`/projects/${projectId}/environments/${environmentId}/edit`)
  }

  const unmountComponent = () => {
    resetOpenedProject()
  }

  useEffect(() => {
    if (openedProject.error !== null) {
      setFormErrors(openedProject.error)
    } else if (openedProject.error !== null) {
      setFormErrors(null)
    }
  }, [
    openedProject.error,
    openedProject.success,
  ])

  useEffect(() => {
    if (openedProject.data && openedProject.success) {
      const project = openedProject.data
      const [
        firstEnvironment,
      ] = project.environments

      Analytics.trackActionEvent('Resource Operation', {
        name: 'server',
        operation: 'create',
        id: openedProject.data.id,
        provider_name: 'Devopness',
      })
      Analytics.trackActionEvent('Resource Operation', {
        name: 'environment',
        provider_name: 'Devopness',
        id: firstEnvironment.id,
        operation: 'create',
      })

      navigateToTheProjectEnvironments(project.id, firstEnvironment.id)
    }
    setSubmitting(false)
  }, [
    openedProject.data,
    openedProject.success,
    openedProject.error,
  ])

  useEffect(() => unmountComponent, [])

  const steppers: StepperDataProps<ProjectFormProps>[] = [
    {
      label: 'Welcome',
      component: <WelcomeProjectStep />,
      validateFields: [],
    },
    {
      label: 'Project',
      component: <FormStep />,
      validateFields: [
        'name',
      ],
    },
  ]

  const handleDisplayAlertError = (errors: SdkExceptions.ErrorResponseData) => {
    if (errors.message) {
      return (
        <Alert
          type="error"
          alertDescription={errors.message}
        />
      )
    }
  }

  return (
    <Container noTopMargin={projectOnBoarding}>
      {formErrors !== null && handleDisplayAlertError(formErrors)}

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
            error={openedProject.error}
            success={openedProject.success}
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
              <Button
                type="submit"
                disabled={submitting}
                loading={submitting}
              >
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
