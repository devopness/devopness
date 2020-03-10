import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useParams } from '@reach/router'
import { useDeployments } from 'app/redux/deployments'

import ProjectsWrapper from './ProjectsWrapper'
import ApplicationWrapper from './ApplicationWrapper'

const DeploymentWrapper = ({ children, components }) => {
  // Load and set Project state (openedProject)

  const params = useParams()

  const { deployId } = params

  const {
    selectDeployment,
    projectDeployments,
  } = useDeployments()

  const Components = components

  useEffect(() => {
    if (deployId &&
      projectDeployments &&
      projectDeployments.data &&
      projectDeployments.data.length > 0) {
      selectDeployment(deployId)
    }
  }, [deployId, projectDeployments.data])

  useEffect(() => {
    return () => {
      console.log('reset deployment state here')
    }
  }, [])

  if (!children) {
    return (
      <ProjectsWrapper>
        <ApplicationWrapper>
          <Components path='/' />
        </ApplicationWrapper>
      </ProjectsWrapper>
    )
  }
  return children
}

DeploymentWrapper.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
  components: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
}

export default DeploymentWrapper
