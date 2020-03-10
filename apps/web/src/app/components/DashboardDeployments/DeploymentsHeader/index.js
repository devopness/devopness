import React from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, AnimationDiv, AnimatedImage, LeftHeader } from './styled'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ label, data, currentStep }) => {
  const totalSteps = data && data.length + 1
  return (
    <ContainerGrid>
      <LeftHeader>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          {label}
        </Text>
      </LeftHeader>

      <AnimationDiv
        step={currentStep || 1}
        maxSteps={totalSteps || 2}
      >
        <AnimatedImage
          src={LoadingImage}
          alt='Loader'
        />
      </AnimationDiv>
    </ContainerGrid>
  )
}

DeploymentsHeader.propTypes = {
  label: PropTypes.string,
  data: PropTypes.array,
  currentStep: PropTypes.number,
}

export default DeploymentsHeader
