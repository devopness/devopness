import React, { useState } from 'react'
import PropTypes from 'prop-types'

import { ContainerGrid, Text, GithubIcon, Button, AnimationDiv } from './styled'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DialogContainer = ({ stage, onDeployClick, ...restProps }) => {
  const [step, setStep] = useState(0)
  const [maxSteps] = useState(5)

  const addStep = () => (
    step < maxSteps && setStep(step + 1)
  )

  return (
    <ContainerGrid {...restProps}>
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

      <div className='RightDiv'>
        <Button onClick={!restProps.isLoading ? onDeployClick : addStep}>
          {/* TODO remove when connected to backend, this buttom needs to disapear when isLoading === true */}
          {!restProps.isLoading ? 'Deploy' : 'Next Step'}
        </Button>
      </div>

      { restProps.isLoading &&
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

DialogContainer.propTypes = {
  stage: PropTypes.string,
  onDeployClick: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
}

export default DialogContainer
