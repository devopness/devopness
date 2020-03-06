import React, { useState } from 'react'
import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import Stepper from 'app/components/core/Stepper'

import RepositoryForm from './RepositoryForm'

const Component = () => {
  const { openedProject } = useProjects()
  const { openedProvider } = useProviders()
  const { openedRepository } = useRepositories()
  const [languageAndFramework, setLanguageAndFramework] = useState(null)
  console.log(languageAndFramework)

  const { upsertApplication } = useApplications()
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  // const nextStep = () =>
  //   currentStepIndex < (steps.length - 1) &&
  //   setCurrentStepIndex(currentStepIndex + 1)

  const goToStep = (targetStepId) =>
    setCurrentStepIndex(targetStepId)

  const onConfirm = (values, event) => {
    event.preventDefault()
    const { language, framework } = languageAndFramework.value

    const newApplicationData = {
      'name': values.domain,
      'framework': framework,
      'programming_language': language,
      'project_id': openedProject.id,
      'public_directory': values.public_directory,
      'source_provider_id': openedProvider.id,
      'repository': openedRepository.full_name,
    }

    upsertApplication(newApplicationData)
    navigate(`/projects/${openedProject.id}/applications`)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/applications`)
  }

  const isInvalidForm = false

  const data = {
    onConfirm,
    onCancel,
    isInvalidForm,
    language: languageAndFramework,
    setLanguage: setLanguageAndFramework,
  }

  const steps = [
    {
      component: <RepositoryForm data={data} />,
      onConfirm,
      onCancel,
      isInvalidForm,
    },
  ]

  return (

    <Stepper
      currentStepIndex={currentStepIndex}
      steps={steps}
      goToStep={goToStep}
    />

  )
}

export default Component
