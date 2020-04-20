import React, { useState, useEffect } from 'react'

import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'

import Stepper from 'app/components/core/Stepper'

import RepositoryForm from './RepositoryForm'

const Component = () => {
  const { openedProject } = useProjects()

  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  const goToStep = (targetStepId) =>
    setCurrentStepIndex(targetStepId)

  const onCancel = () => {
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
