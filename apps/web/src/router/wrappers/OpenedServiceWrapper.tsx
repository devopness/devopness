import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useServices } from 'src/redux/services'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedServiceWrapperProps {
  serviceId: string;
}

const OpenedServiceWrapper = ({ children, serviceId }: PropsWithChildren<OpenedServiceWrapperProps>) => {
  const {
    openedService,
    fetchServiceById,
    resetOpenedServiceData
  } = useServices()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadNetworkRule() {
    if (!serviceId || isNaN(Number(serviceId))) {
      navigate('/404')
    } else if (openedService.data === null) {
      const pathServiceContext = `/services/${serviceId}`
      const isServiceContext = hookLocation.location.href.includes(pathServiceContext)
      if (isServiceContext) {
        fetchServiceById(Number(serviceId))
      }
    }
    return function cleanupNetworkRule() {
      resetOpenedServiceData()
    }
  }, [hookLocation, serviceId])

  if (openedService.data === null) {
    return (<Loader />)
  }

  return children
}

export default OpenedServiceWrapper
