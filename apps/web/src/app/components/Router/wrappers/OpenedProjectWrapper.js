import React, { useEffect, useCallback, useState, memo } from 'react'
import PropTypes from 'prop-types'
import { navigate, useParams } from '@reach/router'

import Loader from 'app/components/core/Loader'

import { useRoutes } from 'app/redux/routes'
import { useProjects } from 'app/redux/projects'

const OpenedProjectWrapper = ({ children, components: Components }) => {
  const [isLoading, setIsLoading] = useState(true)

  const { routes } = useRoutes()
  const {
    fetchProject,
    openedProject,
    resetOpenedProject
  } = useProjects()

  const params = useParams()

  if (params?.projectId && isNaN(params.projectId)) {
    navigate('/404')
  }

  const handleLoadProjectData = useCallback(() => {
    setIsLoading(openedProject.loading)

    if (!openedProject.loading && openedProject.data) {
      if (openedProject.data.servers.length === 0) {
        navigate(`/projects/${openedProject.data.id}/servers/add/`)
      }
    }
  }, [openedProject.loading])

  useEffect(() => {
    if (parseInt(params?.projectId) !== openedProject.data?.id) {
      resetOpenedProject()
    }

    const debouncer = setTimeout(() => {
      params?.projectId && fetchProject(params.projectId)
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [routes?.path])

  useEffect(() => {
    const debouncer = setTimeout(() => {
      if (openedProject.data) {
        handleLoadProjectData()
      }
    }, 500)

    return () => {
      clearTimeout(debouncer)
    }
  }, [openedProject.data])

  if (!isLoading) {
    return (!children) ? <Components path='/' /> : children
  }
  return <Loader />
}

OpenedProjectWrapper.propTypes = {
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

export default memo(OpenedProjectWrapper)
