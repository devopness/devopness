import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { navigate, useParams } from '@reach/router'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'

import ProjectsWrapper from './ProjectsWrapper'

const ApplicationsWrapper = ({ children, components }) => {
  const {
    fetchApplication,
    openedApplication,
    resetOpenedApplication,
  } = useApplications()

  const params = useParams()

  const { fetchDeploymentsByApplicationId, applicationDeployments, resetApplicationDeploymentsData } = useDeployments()

  const { applicationId } = params

  useEffect(() => {
    if (
      applicationId &&
      applicationDeployments?.data &&
      applicationDeployments.data[0] &&
      applicationDeployments.data[0].application_id &&
      (parseInt(applicationId) !== applicationDeployments.data[0].application_id)
    ) {
      resetApplicationDeploymentsData()
    }
  }, [applicationDeployments, applicationId])

  const Components = components

  useEffect(() => {
    if (openedApplication?.id && params?.applicationId && parseInt(params?.applicationId) !== openedApplication?.id) {
      resetOpenedApplication()
    }
  }, [openedApplication, params?.applicationId])

  useEffect(() => {
    if (params && params.applicationId) {
      fetchApplication(applicationId)
    }
  }, [params && params.applicationId])

  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      fetchDeploymentsByApplicationId()
    }
  }, [openedApplication && openedApplication.id])

  if (isNaN(applicationId)) { return navigate('/404/') }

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
