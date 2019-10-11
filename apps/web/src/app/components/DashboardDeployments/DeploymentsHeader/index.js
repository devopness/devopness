import React from 'react'
import PropTypes from 'prop-types'
import { get, some } from 'lodash'

import { useProfile } from 'app/redux/profile'
import { useDeployments } from 'app/redux/deployments'
import { PENDING_STATUS } from 'app/redux/deployments/constants'

import { ContainerGrid, Text, GithubIcon, Button, AnimationDiv } from './styled'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ onDeployClick, ...restProps }) => {
  const { selectedRepos } = useProfile()
  const { deployments } = useDeployments()

  const username = get(selectedRepos, '[0].user_name')
  const isLoading = some(deployments.data, item => item.status === PENDING_STATUS)

  return (
    <ContainerGrid isLoading={isLoading} {...restProps}>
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

      {!isLoading && (
        <div className='RightDiv'>
          <Button onClick={onDeployClick}>
            Deploy
          </Button>
        </div>
      )}

      {isLoading && (
        <AnimationDiv step={0} maxSteps={1}>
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
