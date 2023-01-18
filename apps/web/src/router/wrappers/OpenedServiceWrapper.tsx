import { PropsWithChildren, useEffect } from 'react'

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
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/services/[0-9]+'
        const isServiceContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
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
