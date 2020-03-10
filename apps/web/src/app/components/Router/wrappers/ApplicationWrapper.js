import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useParams } from '@reach/router'
import { useApplications } from 'app/redux/applications'
import { useDeployments } from 'app/redux/deployments'

import ProjectsWrapper from './ProjectsWrapper'

const ApplicationsWrapper = ({ children, components }) => {
  // Load and set Project state (openedProject)
  const {
    applications,
    selectApplication,
    openedApplication
  } = useApplications()
  const params = useParams()

  const { applicationId } = params

  const Components = components
  const { fetchDeploymentsByAppId, appDeployments } = useDeployments()

  useEffect(() => {
    if (params && params.applicationId) {
      applications.data && selectApplication(applicationId)
    }
  }, [applications.data])

  useEffect(() => {
    if (openedApplication && openedApplication.id) {
      !appDeployments.data && fetchDeploymentsByAppId()
    }
  }, [openedApplication])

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
