import React from 'react'

import imagePlaceholder from 'assets/images/upload_logo_512px-01.svg'

import { useProjects } from 'app/redux/projects'

import StepManager from 'app/components/core/MultiStepForm/StepManager'

import ProjectName from './ProjectName'
import ProjectImage from './ProjectImage'
import LogoConfirmation from './LogoConfirmation'

const steps = [
  ProjectName,
  ProjectImage,
  LogoConfirmation,
]

const StepperNewProject = (props) => {
  const {
    openedProject,
    addProject,
    updateProject,
    changeCurrentProject,
    errors,
  } = useProjects()

  const { newProject } = errors

  const currentImage = (
    openedProject.logo_image ||
    openedProject.logo_url ||
    imagePlaceholder
  )

  const handleSubmit = (values) => {
    addData(values)
    updateProject({ ...openedProject })
  }

  const handleImageSubmit = data => changeCurrentProject({ logo_image: data })
  const resetImage = () => changeCurrentProject({ logo_image: null })
  const handleImageConfirm = () => {
    updateProject({
      ...openedProject,
      logo_url: null,
    })
  }

  const addData = newData => {
    changeCurrentProject({
      ...newData,
      logo_image: null,
      logo_url: null
    })

    addProject({ ...newData })
  }

  return (
    <StepManager
      steps={steps}
      data={openedProject}
      addData={addData}
      handleSubmit={handleSubmit}
      handleImageSubmit={handleImageSubmit}
      currentImage={currentImage}
      resetImage={resetImage}
      errorResponse={newProject}
      handleImageConfirm={handleImageConfirm}
    />
  )
}

export default StepperNewProject
