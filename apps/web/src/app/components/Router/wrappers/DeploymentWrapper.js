import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { navigate, useParams } from '@reach/router'
import { useDeployments } from 'app/redux/deployments'
import { useProjects } from 'app/redux/projects'

import ProjectsWrapper from './ProjectsWrapper'
import ApplicationWrapper from './ApplicationWrapper'

const DeploymentWrapper = ({ children, components }) => {
  // Load and set Project state (openedProject)
  const params = useParams()
  const { deployId } = params
  const {
    selectDeployment,
    projectDeployments,
    fetchDeploymentsByProjectId
  } = useDeployments()
  const { openedProject } = useProjects()

  const Components = components
  if (isNaN(deployId)) { return navigate('/404') }

  useEffect(() => {
    openedProject && openedProject.id && fetchDeploymentsByProjectId()
  }, [])

  useEffect(() => {
    if (deployId &&
      projectDeployments &&
      projectDeployments.data &&
      projectDeployments.data.length > 0) {
      selectDeployment(deployId)
    }
  }, [deployId, projectDeployments.data])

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
