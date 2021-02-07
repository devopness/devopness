import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useApplications } from 'app/redux/applications'
import Loader from 'app/components/core/Loader'

const ApplicationsWrapper = ({ applicationId, children }) => {
  const {
    fetchApplication,
    openedApplication,
    resetOpenedApplication,
  } = useApplications()

  useEffect(function loadApplication () {
    // TODO: check if applicationId it's not the current opened application, so we don't fetch it again
    if (!applicationId || isNaN(applicationId)) {
      navigate('/404')
    } else {
      fetchApplication(applicationId)
    }

    return function cleanupApplication () {
      resetOpenedApplication()
    }
  }, [applicationId])

  if (openedApplication.loading || !openedApplication.data) {
    return <Loader />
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
