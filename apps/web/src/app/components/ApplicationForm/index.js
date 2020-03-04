import React, { useState } from 'react'
import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'

import Stepper from 'app/components/core/Stepper'

import ConnectSourceForm from './ConnectSourceForm'
import RepositoryForm from './RepositoryForm'

const Component = () => {
  const { openedProject } = useProjects()
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  const nextStep = () =>
    currentStepIndex < (steps.length - 1) &&
    setCurrentStepIndex(currentStepIndex + 1)

  const goToStep = (targetStepId) =>
    setCurrentStepIndex(targetStepId)

  const onConfirm = () => {
    nextStep()
  }

  const onCancel = () => {
    navigate(`/projects/${openedProject.id}/applications`)
  }

  const isInvalidForm = false

  const steps = [
    {
      component: <ConnectSourceForm />,
      onConfirm,
      onCancel,
      isInvalidForm,
    },
    {
      component: <RepositoryForm />,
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
