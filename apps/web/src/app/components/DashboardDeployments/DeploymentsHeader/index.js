import React from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, Button, AnimationDiv } from './styled'
import { deployMock } from './hook'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ onDeployClick, ...restProps }) => {
  const { step, maxSteps, isLoading } = deployMock()
  // eslint-disable-next-line no-debugger
  // debugger

  return (
    <ContainerGrid isLoading={isLoading} {...restProps}>
      {/* TODO: use grid to better mobile */}
      <div className='LeftDiv'>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          plantaz/devopness
          <Text color='secondary'>
            Branch MASTER
          </Text>
        </Text>
      </div>

      {!isLoading && <div className='RightDiv'>
        <Button onClick={onDeployClick}>
          Deploy
        </Button>
      </div>}

      {isLoading &&
        <AnimationDiv step={step} maxSteps={maxSteps}>
          <img
            src={LoadingImage}
            alt='Loader'
          />
        </AnimationDiv>
      }
    </ContainerGrid>
  )
}

DeploymentsHeader.propTypes = {
  onDeployClick: PropTypes.func.isRequired,
}

export default DeploymentsHeader
