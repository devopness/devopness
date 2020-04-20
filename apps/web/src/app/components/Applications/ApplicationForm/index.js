import React, { useState, useEffect } from 'react'

import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useProviders } from 'app/redux/providers'
import { useRepositories } from 'app/redux/repositories'
import { useApplications } from 'app/redux/applications'

import Stepper from 'app/components/core/Stepper'

import RepositoryForm from './RepositoryForm'

const Component = () => {
  const { openedProject } = useProjects()
  const { selectProvider, resetOpenedProvider, providers } = useProviders()
  const { openedApplication, resetOpenedApplication } = useApplications()
  const { openedRepository, selectRepository, repositories, resetOpenedRepository } = useRepositories()

  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  // If is in edit mode the form will load and set data on it's initialization
  useEffect(() => {
    if (
      openedApplication &&
      openedApplication.id &&
      openedApplication.source_provider &&
      openedApplication.source_provider?.id &&
      providers
    ) {
      selectProvider(openedApplication.source_provider.id)
    }
  }, [openedApplication, providers])

  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      if (repositories && repositories.data && repositories.data.length > 0 && !openedRepository) {
        selectRepository(openedApplication.repository.split('/')[1])
      }
    }
  }, [repositories])

  useEffect(() => {
    if (location.pathname.includes('new')) {
      resetOpenedApplication()
      resetOpenedRepository()
      resetOpenedProvider()
    }
    return () => {
      resetOpenedApplication()
      resetOpenedRepository()
      resetOpenedProvider()
    }
  }, [])

  const goToStep = (targetStepId) =>
    setCurrentStepIndex(targetStepId)

  const onCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/applications/`)
  }

  const isInvalidForm = false

  const data = {
    onCancel,
    isInvalidForm,
    openedProject,
  }

  const steps = [
    {
      component: <RepositoryForm data={data} />,
      onCancel,
      isInvalidForm,
    },
    {
      component: <h1>oi</h1>,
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
