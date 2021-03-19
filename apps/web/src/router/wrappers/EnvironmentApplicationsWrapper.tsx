import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useApplications } from 'src/app/redux/applications'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentApplicationsWrapperProps {
  environmentId: string;
}

const EnvironmentApplicationsWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentApplicationsWrapperProps>) => {
  const {
    applications,
    fetchListEnvironmentApplications,
    resetApplicationsData
  } = useApplications()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadApplication() {
    if (!environmentId) {
      navigate('/404')
    } else if (applications.data === null) {
      const pathApplicationsContext = `/environments/${environmentId}/applications`
      const isApplicationsContext = hookLocation.location.href.includes(pathApplicationsContext)
      if (isApplicationsContext) {
        fetchListEnvironmentApplications(Number(environmentId))
      }
    }
    return function cleanupApplication() {
      resetApplicationsData()
    }
  }, [hookLocation, environmentId])

  return children
}

export default EnvironmentApplicationsWrapper
