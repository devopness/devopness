import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { useParams } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useDeployments } from 'app/redux/deployments'

const ProjectsWrapper = ({ children, components }) => {
  const {
    fetchDeploymentsByProjectId
  } = useDeployments()
  const { projectsList, selectProject } = useProjects()
  const params = useParams()

  const Components = components

  useEffect(() => {
    if (params && params.projectId && projectsList) {
      // set openedProject by URL
      selectProject(params.projectId)
    }
  }, [projectsList])

  useEffect(() => {
    fetchDeploymentsByProjectId()
  }, [])
  if (!children) {
    return (
      <Components path='/' />
    )
  }
  return children
}

ProjectsWrapper.propTypes = {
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

export default ProjectsWrapper
