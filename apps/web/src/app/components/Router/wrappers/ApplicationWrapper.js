import React, { useEffect } from 'react'
import PropTypes from 'prop-types'

import { navigate, useParams } from '@reach/router'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'

import ProjectsWrapper from './ProjectsWrapper'

const ApplicationsWrapper = ({ children, components }) => {
  const {
    applications,
    fetchApplication,
    openedApplication
  } = useApplications()
  const params = useParams()
  const { fetchDeploymentsByAppId } = useDeployments()

  const { applicationId } = params
  const Components = components

  useEffect(() => {
    if (params && params.applicationId) {
      applications.data && fetchApplication(applicationId)
    }
  }, [params && params.applicationId])

  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      fetchDeploymentsByAppId()
    }
  }, [openedApplication && openedApplication.id])

  if (isNaN(applicationId)) { return navigate('/404') }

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
