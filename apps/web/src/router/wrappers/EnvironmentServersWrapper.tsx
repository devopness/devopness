import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useServers } from 'src/redux/servers'

interface EnvironmentServersWrapperProps {
  environmentId: string;
}

const EnvironmentServersWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentServersWrapperProps>) => {
  const {
    servers,
    fetchListEnvironmentServers,
    resetServersData
  } = useServers()

  useEffect(function loadEnvironmentNetworkRules() {
    if (!environmentId) {
      navigate('/404')
    } else if (servers.data === null) {
      fetchListEnvironmentServers(Number(environmentId))
    }
    return function cleanupEnvironmentNetworkRules() {
      resetServersData()
    }
  }, [environmentId])

  if (servers.data === null && servers.loading) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentServersWrapper
