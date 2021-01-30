import React, { PropsWithChildren, useEffect } from 'react'
import { navigate, useParams } from '@reach/router'

import { useDeployments } from '../../app/redux/deployments'

import DeploymentsWrapper from './DeploymentsWrapper'

interface OpenedDeploymentWrapperProps { }

const OpenedDeploymentWrapper = ({ children }: PropsWithChildren<OpenedDeploymentWrapperProps>) => {
  const params = useParams()

  const { fetchDeployment } = useDeployments()

  if (isNaN(params?.deployId)) {
    navigate('/404/')
  }

  useEffect(() => {
    if (params?.deployId) {
      fetchDeployment(params?.deployId)
    }
  }, [params?.deployId])

  return <DeploymentsWrapper>{children}</DeploymentsWrapper>
}

export default OpenedDeploymentWrapper
