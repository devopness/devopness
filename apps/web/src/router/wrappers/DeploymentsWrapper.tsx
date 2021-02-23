import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'
import { useDeployments } from '../../app/redux/deployments'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface DeploymentsWrapperProps {
  projectId: number;
  applicationId: number;
}

const DeploymentsWrapper = ({ applicationId, children }: PropsWithChildren<DeploymentsWrapperProps>) => {
  const {
    applicationDeployments,
    fetchDeploymentsByApplicationId,
    resetApplicationDeployments,
  } = useDeployments()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadApplicationDeployments() {
    // TODO: check if applicationId it's not the current opened application deployments, so we don't fetch it again
    if (!applicationId || isNaN(applicationId)) {
      navigate('/404')
    } else {
      fetchDeploymentsByApplicationId()
    }

    return function cleanupApplicationDeployments() {
      resetApplicationDeployments()
    }
  }, [hookLocation, applicationId])

  if (applicationDeployments.loading || !applicationDeployments.data) {
    return <Loader />
  }

  return children
}

export default DeploymentsWrapper
