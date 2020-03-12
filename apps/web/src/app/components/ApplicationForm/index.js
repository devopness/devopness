import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import Stepper from 'app/components/core/Stepper'

import RepositoryForm from './RepositoryForm'

import { languages } from './constants'

const Component = () => {
  const { openedProject } = useProjects()
  const { openedProvider, selectProvider } = useProviders()
  const { upsertApplication, openedApplication } = useApplications()
  const { openedRepository, selectRepository, repositories } = useRepositories()

  const [domain, setDomain] = useState(null)
  const [directory, setDirectory] = useState(null)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [languageAndFramework, setLanguageAndFramework] = useState(null)

  // If is in edit mode the form will load and set data on it's initialization
  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      const selectedLanguage = languages.find(lang =>
        lang.value.language === openedApplication.programming_language
      )
      selectProvider(openedApplication.source_provider.id)
      setLanguageAndFramework(selectedLanguage)
      setDomain(openedApplication.name)
      setDirectory(openedApplication.public_directory)
    }
  }, [openedApplication])

  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      if (repositories.data.length > 0 && !openedRepository) {
        selectRepository(openedApplication.repository.split('/')[1])
      }
    }
  }, [repositories])

  const goToStep = (targetStepId) =>
    setCurrentStepIndex(targetStepId)

  const onConfirm = (values, event) => {
    event.preventDefault()
    const { language, framework } = languageAndFramework.value

    const newApplicationData = {
      'id': openedApplication.id,
      'name': values.domain,
      'framework': framework,
      'programming_language': language,
      'project_id': openedProject.id,
      'public_directory': values.public_directory,
      'source_provider_id': openedProvider.id,
      'repository': openedRepository.full_name,
    }

    upsertApplication(newApplicationData)
    navigate(`/projects/${openedProject.id}/applications/`)
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/applications/`)
  }

  const isInvalidForm = false

  const data = {
    onConfirm,
    onCancel,
    isInvalidForm,
    language: languageAndFramework,
    setLanguage: setLanguageAndFramework,
    directory: directory,
    setDirectory: setDirectory,
    domain: domain,
    setDomain: setDomain,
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
