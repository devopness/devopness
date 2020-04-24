import React, { useState } from 'react'
import SubMenu from 'app/components/core/SubMenu'

import { navigate } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'

import Stepper from 'app/components/core/Stepper'

import RepositoryForm from './RepositoryForm'

const Component = () => {
  const { openedProject } = useProjects()
  const { openedApplication } = useApplications()
  const [currentStepIndex, setCurrentStepIndex] = useState(0)

  const goToStep = (targetStepId) =>
    setCurrentStepIndex(targetStepId)

  const onCancel = (event) => {
    event.preventDefault()
    if (openedApplication?.id) {
      navigate(`/projects/${openedProject.id}/applications/${openedApplication.id}/`)
    } else {
      navigate(`/projects/${openedProject.id}/applications/`)
    }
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
    }
  ]
  const menu = {
    titles: ['Application Settings'],
    buttons: []
  }

  return (
    <>
      <SubMenu menu={menu} />
      <Stepper
        currentStepIndex={currentStepIndex}
        steps={steps}
        goToStep={goToStep}
      />
    </>
  )
}

export default Component
