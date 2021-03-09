import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useServices } from 'src/redux/services'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentServicesWrapperProps {
  environmentId: string;
}

const EnvironmentServicesWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentServicesWrapperProps>) => {
  const {
    services,
    fetchListEnvironmentServices,
    resetServicesData
  } = useServices()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironmentServices() {
    if (!environmentId || isNaN(Number(environmentId))) {
      navigate('/404')
    } else if (services.data === null) {
      const pathServicesContext = `/environments/${environmentId}/services`
      const isServicesContext = hookLocation.location.href.includes(pathServicesContext)
      if (isServicesContext) {
        fetchListEnvironmentServices(Number(environmentId))
      }
    }
    return function cleanupEnvironmentServices() {
      resetServicesData()
    }
  }, [hookLocation, environmentId])

  if (services.data === null) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentServicesWrapper
