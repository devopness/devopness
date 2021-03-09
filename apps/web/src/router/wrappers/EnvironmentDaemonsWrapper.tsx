import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from 'src/app/components/core/Loader'

import { useDaemons } from 'src/app/redux/daemons'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentDaemonsWrapperProps {
  environmentId: string;
}

const EnvironmentDaemonsWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentDaemonsWrapperProps>) => {
  const {
    daemons,
    fetchListEnvironmentDaemons,
    resetDaemonsData
  } = useDaemons()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironmentDaemons() {
    if (!environmentId || isNaN(Number(environmentId))) {
      navigate('/404')
    } else if (daemons.data === null) {
      const pathDaemonsContext = `/environments/${environmentId}/daemons`
      const isDaemonsContext = hookLocation.location.href.includes(pathDaemonsContext)
      if (isDaemonsContext) {
        fetchListEnvironmentDaemons(Number(environmentId))
      }
    }
    return function cleanupEnvironmentDaemons() {
      resetDaemonsData()
    }
  }, [hookLocation, environmentId])

  if (daemons.data === null) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentDaemonsWrapper
