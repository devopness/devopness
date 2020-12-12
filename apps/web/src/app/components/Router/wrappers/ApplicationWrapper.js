import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { navigate, useParams } from '@reach/router'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'

import ProjectsWrapper from './ProjectsWrapper'

const ApplicationsWrapper = ({ children, components: Components }) => {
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
    if (openedApplication?.id && params?.applicationId && parseInt(params?.applicationId) !== openedApplication?.id) {
      resetOpenedApplication()
    }
  }, [openedApplication, params?.applicationId])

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
