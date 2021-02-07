import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useDeployments } from '../../app/redux/deployments'
import Loader from '../../app/components/core/Loader'
export interface OpenedDeploymentWrapperProps {
  deployId: number;
}

const OpenedDeploymentWrapper = ({ children, deployId } : PropsWithChildren<OpenedDeploymentWrapperProps>) => {
  const { openedDeployment, fetchDeployment, resetOpenedDeployment } = useDeployments()

  useEffect(function loadDeployment () {
    // TODO: check if openedDeployment it's not the current opened deploy, so we don't fetch it again
    if (!deployId || isNaN(deployId)) {
      navigate('/404')
    } else {
      fetchDeployment(deployId)
    }

    return function cleanupDeployment () {
      resetOpenedDeployment()
    }
  }, [deployId])

  if (openedDeployment.loading || !openedDeployment.data) {
    return <Loader />
  }

  return children
}

export default OpenedDeploymentWrapper
