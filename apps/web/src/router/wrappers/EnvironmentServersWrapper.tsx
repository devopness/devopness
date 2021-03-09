import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useServers } from 'src/redux/servers'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentServersWrapperProps {
  environmentId: string;
}

const EnvironmentServersWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentServersWrapperProps>) => {
  const {
    servers,
    fetchListEnvironmentServers,
    resetServersData
  } = useServers()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironmentNetworkRules() {
    if (!environmentId || isNaN(Number(environmentId))) {
      navigate('/404')
    } else if (servers.data === null) {
      const pathServersContext = `/environments/${environmentId}/servers`
      const isServersContext = hookLocation.location.href.includes(pathServersContext)
      if (isServersContext) {
        fetchListEnvironmentServers(Number(environmentId))
      }
    }
    return function cleanupEnvironmentNetworkRules() {
      resetServersData()
    }
  }, [hookLocation, environmentId])

  if (servers.data === null) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentServersWrapper
