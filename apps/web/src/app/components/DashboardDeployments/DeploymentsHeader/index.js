import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { get } from 'lodash'

import { useProfile } from 'app/redux/profile'
import { useActions } from 'app/redux/actions'
import { useDeployments } from 'app/redux/deployments'

import { ContainerGrid, Text, GithubIcon, Button, AnimationDiv } from './styled'

import LoadingImage from 'assets/images/DeploymentLoadingSpaceship.svg'

const DeploymentsHeader = ({ onDeployClick, ...restProps }) => {
  const { actions, getPendingFilteredActions } = useActions()
  const { selectedRepos } = useProfile()
  const { fetchDeployments } = useDeployments()

  const username = get(selectedRepos, '[0].user_name')

  const [activeDeployments, setActiveDeployments] = useState(undefined)
  const [deploymentsCount, setDeploymentsCount] = useState(0)

  // Update deployments status based on actions
  useEffect(() => {
    const deploymentsPendingActions = getPendingFilteredActions('deployment')
    if (deploymentsPendingActions && deploymentsPendingActions.length) {
      setActiveDeployments(deploymentsPendingActions[0])
      setDeploymentsCount(deploymentsPendingActions.length)
    } else {
      if (deploymentsCount > 0) {
        fetchDeployments()
        setDeploymentsCount(0)
      }
      setActiveDeployments(undefined)
    }
  }, [actions.actions])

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
}

export default DeploymentsHeader
