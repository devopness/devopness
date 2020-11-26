import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import Loader from 'app/components/core/Loader'

import { useProjects } from 'app/redux/projects'

const ProjectsWrapper = ({ children, components: Components }) => {
  const [isLoading, setIsLoading] = useState(true)

  const { projects } = useProjects()

  const handleLoadProjects = useCallback(() => {
    if (projects.data) {
      setIsLoading(projects.loading)
      if (projects.data.length === 0) {
        navigate(`/projects/add/`)
      }
    }
  }, [projects.data])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (!projects.loading) {
        handleLoadProjects()
      }
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [projects.loading])

  if (!isLoading) {
    return (!children) ? <Components path='/' /> : children
  }
  return <Loader />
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
