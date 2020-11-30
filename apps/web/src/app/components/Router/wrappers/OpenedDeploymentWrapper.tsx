import React, { useEffect } from 'react'

import { navigate, useParams } from '@reach/router'
import { useDeployments } from '../../../../app/redux/deployments'

import DeploymentsWrapper from './DeploymentsWrapper'

const OpenedDeploymentWrapper: React.FC = (props) => {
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

  return <DeploymentsWrapper>{props.children}</DeploymentsWrapper>
}

export default OpenedDeploymentWrapper
