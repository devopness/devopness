import React, { useEffect, useMemo } from 'react'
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
    fetchDeployment,
    fetchDeploymentsByProjectId,
    openedDeployment,
    resetOpenedDeployment,
  } = useDeployments()

  const { openedProject } = useProjects()

  const Components = components

  useMemo(() => {
    console.log('useMemo resetOpenedDeployment')

    if (params?.deployId && openedDeployment?.data?.id && parseInt(params.deployId) !== openedDeployment.data.id) {
      console.log('resetOpenedDeployment')
      resetOpenedDeployment()
    }
  }, [openedDeployment, params?.deployId])

  if (isNaN(deployId)) { return navigate('/404/') }

  useEffect(() => {
    openedProject && openedProject.id && fetchDeploymentsByProjectId()
  }, [])

  useEffect(() => {
    if (deployId) { fetchDeployment(deployId) }
  }, [deployId])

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
