import React from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, AnimationDiv, AnimatedImage, LeftHeader } from './styled'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ label, data, currentStep, currentStatus }) => {
  const totalSteps = data && data.length + 1
  const isInProgress = () =>
    currentStatus === 'in-progress' || currentStatus === 'pending'
  const getHeaderColor = () => {
    const highlightColors = {
      pending: 'primary',
      completed: 'success',
      failed: 'error',
    }
    return isInProgress() ? 'lightPrimary' : highlightColors[currentStatus]
  }
  return (
    <ContainerGrid background={getHeaderColor()} >
      <LeftHeader>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          {label}
        </Text>
      </LeftHeader>
      {
        currentStatus === 'pending' &&
        <AnimationDiv
          step={currentStep || 1}
          maxSteps={totalSteps || 2}
        >
          <AnimatedImage
            src={LoadingImage}
            alt='Loader'
          />
        </AnimationDiv>
      }
    </ContainerGrid>
  )
}

DeploymentsHeader.propTypes = {
  label: PropTypes.string,
  currentStatus: PropTypes.string,
  data: PropTypes.array,
  currentStep: PropTypes.number,
}

export default DeploymentsHeader
