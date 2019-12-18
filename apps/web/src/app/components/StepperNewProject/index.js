import React, { useState } from 'react'

import imagePlaceholder from 'assets/images/box_logo.png'

import { useProjects } from 'app/redux/projects'

import MultiStepForm from 'app/components/core/MultiStepForm'

import ProjectName from './ProjectName'
import ProjectImage from './ProjectImage'
import LogoConfirmation from './LogoConfirmation'

const steps = [
  ProjectName,
  ProjectImage,
  LogoConfirmation,
]

const StepperNewProject = (props) => {
  const [step, setStep] = useState(0)
  const [lastVisited, setLastVisited] = useState(0)
  const hasNext = steps.length - 1 > step
  const hasPrevious = step > 0
  const Step = steps[step]
  const {
    openedProject,
    upsertProject,
    changeCurrentProject,
    fetchProjectsList,
    errorResponse
  } = useProjects()

  const currentImage = (
    openedProject.logo_image ||
    openedProject.logo_url ||
    imagePlaceholder
  )

  const handleSubmit = (values) => {
    addData(values)
    nextStep()
    upsertProject({ ...openedProject })
  }

  const handleImageSubmit = data => changeCurrentProject({ logo_image: data })
  const resetImage = () => changeCurrentProject({ logo_image: imagePlaceholder })
  const handleImageConfirm = () => {
    upsertProject({
      ...openedProject,
      logo_url: null,
    })
    fetchProjectsList()
  }

  const nextStep = () => hasNext && (
    setStep(step + 1),
    setLastVisited(step + 1)
  )

  const previousStep = () => setStep(
    hasPrevious ? step - 1 : step
  )

  const setStepOnCLick = (index, step) => setStep(
    index <= lastVisited ? index : step
  )

  const addData = newData => {
    changeCurrentProject({
      ...newData,
      logo_image: null,
      logo_url: null
    })
    upsertProject({ ...newData })
  }

  return (
    <MultiStepForm
      steps={steps}
      Step={Step}
      step={step}
      data={openedProject}
      hasNext={hasNext}
      hasPrevious={hasPrevious}
      addData={addData}
      nextStep={nextStep}
      previousStep={previousStep}
      setStepOnCLick={setStepOnCLick}
      handleSubmit={handleSubmit}
      handleImageSubmit={handleImageSubmit}
      currentImage={currentImage}
      resetImage={resetImage}
      errorResponse={errorResponse}
      handleImageConfirm={handleImageConfirm}
    />
  )
}

export default StepperNewProject
