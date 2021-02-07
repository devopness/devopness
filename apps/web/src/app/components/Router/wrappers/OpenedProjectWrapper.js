import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import Loader from 'app/components/core/Loader'

import { useProjects } from 'app/redux/projects'

const OpenedProjectWrapper = ({ children, projectId }) => {
  const {
    fetchProject,
    openedProject,
    resetOpenedProject
  } = useProjects()

  useEffect(function loadProject () {
    // TODO: check if projectId it's not the current opened project, so we don't fetch it again
    if (!projectId || isNaN(projectId)) {
      navigate('/404')
    } else {
      fetchProject(projectId)
    }

    return function cleanupProject () {
      resetOpenedProject()
    }
  }, [projectId])

  useEffect(() => {
    if (!openedProject.loading && openedProject.data) {
      if (openedProject.data.servers?.length === 0) {
        navigate(`/projects/${openedProject.data.id}/servers/add/`)
      }
    }
  }, [openedProject.loading])

  if (openedProject.loading || !openedProject.data) {
    return <Loader />
  }

  return children
}

OpenedProjectWrapper.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.any,
  ]),
  components: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
    PropTypes.func,
  ]),
}

export default OpenedProjectWrapper
