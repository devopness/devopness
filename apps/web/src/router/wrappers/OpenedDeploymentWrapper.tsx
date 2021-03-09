import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useDeployments } from '../../app/redux/deployments'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
import Loader from '../../app/components/core/Loader'
export interface OpenedDeploymentWrapperProps {
  deployId: number;
}

const OpenedDeploymentWrapper = ({ children, deployId }: PropsWithChildren<OpenedDeploymentWrapperProps>) => {
  const {
    openedDeployment,
    fetchDeployment,
    resetOpenedDeployment
  } = useDeployments()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadDeployment() {
    if (!deployId || isNaN(Number(deployId))) {
      navigate('/404')
    } else {
      const pathDeploymentContext = `/deployments/${deployId}`
      const isDeploymentContext = hookLocation.location.href.includes(pathDeploymentContext)
      if (isDeploymentContext) {
        fetchDeployment(Number(deployId))
      }
    }

    return function cleanupDeployment() {
      resetOpenedDeployment()
    }
  }, [hookLocation, deployId])

  if (openedDeployment.data === null) {
    return <Loader />
  }

  return children
}

export default OpenedDeploymentWrapper
