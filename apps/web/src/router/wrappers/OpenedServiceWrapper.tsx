import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useServices } from 'src/redux/services'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedServiceWrapperProps {
  serviceId: string
}

const OpenedServiceWrapper = ({
  children,
  serviceId,
}: PropsWithChildren<OpenedServiceWrapperProps>) => {
  const { fetchServiceById, resetOpenedServiceData } = useServices()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!serviceId || isNaN(Number(serviceId))) {
        navigate('/404')
      } else {
        const pathServiceContext = `/services/${serviceId}`
        const isServiceContext = hookLocation.location.href.includes(
          pathServiceContext
        )
        if (isServiceContext) {
          fetchServiceById(Number(serviceId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedServiceData()
      }
    },
    [hookLocation, serviceId]
  )

  return children
}

export default OpenedServiceWrapper
