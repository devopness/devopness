import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'
import { useDeployments } from '../../app/redux/deployments'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ApplicationDeploymentsWrapperProps {
  applicationId: string;
}

const ApplicationDeploymentsWrapper = ({ applicationId, children }: PropsWithChildren<ApplicationDeploymentsWrapperProps>) => {
  const {
    applicationDeployments,
    fetchDeploymentsByApplicationId,
    resetApplicationDeployments,
  } = useDeployments()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadApplicationDeployments() {
    // TODO: check if applicationId it's not the current opened application deployments, so we don't fetch it again
    if (!applicationId || isNaN(Number(applicationId))) {
      navigate('/404')
    } else if (applicationDeployments.data === null) {
      const pathDeploymentsContext = `/applications/${applicationId}/deployments`
      const isDeploymentsContext = hookLocation.location.href.includes(pathDeploymentsContext)
      if (isDeploymentsContext) {
        fetchDeploymentsByApplicationId(applicationId)
      }
    }

    return function cleanupApplicationDeployments() {
      resetApplicationDeployments()
    }
  }, [hookLocation, applicationId])

  if (applicationDeployments.data === null) {
    return <Loader />
  }

  return children
}

export default ApplicationDeploymentsWrapper
