import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import Loader from 'app/components/core/Loader'

import { useProjects } from 'app/redux/projects'

const ProjectsWrapper = ({ children }) => {
  const { projects, resetProjects, fetchProjects } = useProjects()

  useEffect(function loadProjects () {
    resetProjects()
    fetchProjects()
  }, [])

  useEffect(() => {
    if (!projects.loading && projects.data) {
      if (projects.data?.length === 0) {
        navigate(`/projects/add/`)
      }
    }
  }, [projects.loading, projects.data])

  if (projects.loading) {
    return <Loader />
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
