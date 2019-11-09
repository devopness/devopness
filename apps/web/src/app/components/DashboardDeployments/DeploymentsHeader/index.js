import React from 'react'
import PropTypes from 'prop-types'
import { get } from 'lodash'

import { useProfile } from 'app/redux/profile'

import { ContainerGrid, Text, GithubIcon, Button, AnimationDiv } from './styled'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ onDeployClick, activeDeployments, ...restProps }) => {
  const { selectedRepos } = useProfile()

  const username = get(selectedRepos, '[0].user_name')

  return (
    <ContainerGrid {...restProps}>
      {/* TODO: use grid to better mobile */}
      <div className='LeftDiv'>
        <GithubIcon />
        <Text color='secondary' variant='h6'>
          {username}
          <Text color='secondary'>
            Select a project to deploy
          </Text>
        </Text>
      </div>

      {!activeDeployments && (
        <div className='RightDiv'>
          <Button onClick={onDeployClick}>
            Deploy
          </Button>
        </div>
      )}

      {activeDeployments && (
        // Remove || condition when backend start sending real data
        <AnimationDiv
          step={activeDeployments.current_step}
          maxSteps={activeDeployments.total_steps || 2}
        >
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
  activeDeployments: PropTypes.object,
}

export default DeploymentsHeader
