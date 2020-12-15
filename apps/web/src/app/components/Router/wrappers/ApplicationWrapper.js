import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { navigate, useParams } from '@reach/router'
import { useProjects } from 'app/redux/projects'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'

import ProjectsWrapper from './ProjectsWrapper'

const ApplicationsWrapper = ({ children, components: Components }) => {
  const { fetchProject } = useProjects()

  const {
    fetchApplication,
    openedApplication,
    resetOpenedApplication,
  } = useApplications()

  const {
    fetchDeploymentsByApplicationId,
    resetApplicationDeploymentsData
  } = useDeployments()

  const params = useParams()

  useEffect(() => {
    if (params?.applicationId) {
      fetchApplication(params.applicationId)
    }
  }, [params?.applicationId])

  useEffect(() => {
    if (openedApplication.data) {
      fetchDeploymentsByApplicationId()
    }
    return () => {
      resetApplicationDeploymentsData()
    }
  }, [openedApplication.data])

  useEffect(() => {
    params?.projectId && fetchProject(params.projectId)
    return () => {
      resetOpenedApplication()
    }
  }, [])

  if (isNaN(params?.applicationId)) {
    return navigate('/404/')
  }

  if (!children) {
    return (
      <ProjectsWrapper>
        <Components path='/' />
      </ProjectsWrapper>
    )
  }
  return children
}

ApplicationsWrapper.propTypes = {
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

export default ApplicationsWrapper
