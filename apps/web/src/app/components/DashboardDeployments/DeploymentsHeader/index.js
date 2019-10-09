import React from 'react'
import PropTypes from 'prop-types'
import { get } from 'lodash'

import { useProfile } from 'app/redux/profile'

import { ContainerGrid, Text, GithubIcon, Button, AnimationDiv } from './styled'
import { deployMock } from './hook'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ onDeployClick, ...restProps }) => {
  const { step, maxSteps, isLoading } = deployMock()
  const { repositories, selectedProvider } = useProfile()
  const selectedRepos = get(repositories, `providers.${selectedProvider}`)
  const username = get(selectedRepos, '[0].user_name')

  return (
    <ContainerGrid isLoading={isLoading} {...restProps}>
      {/* TODO: use grid to better mobile */}
      <div className='LeftDiv'>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          {username}
          <Text color='secondary'>
            Select a project and branch to deploy
          </Text>
        </Text>
      </div>

      {!isLoading && (
        <div className='RightDiv'>
          <Button onClick={onDeployClick}>
            Deploy
          </Button>
        </div>
      )}

      {isLoading && (
        <AnimationDiv step={step} maxSteps={maxSteps}>
          <img
            src={LoadingImage}
            alt='Loader'
          />
        </AnimationDiv>
      )}
    </ContainerGrid>
  )
}

DeploymentsHeader.propTypes = {
  onDeployClick: PropTypes.func.isRequired,
}

export default DeploymentsHeader
