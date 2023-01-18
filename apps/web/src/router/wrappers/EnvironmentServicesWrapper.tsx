import { PropsWithChildren, useEffect } from 'react'

import { useServices } from 'src/redux/services'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentServicesWrapperProps {
  environmentId: string
}

const EnvironmentServicesWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentServicesWrapperProps>) => {
  const { resetServicesData } = useServices()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentServices() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupEnvironmentServices() {
        resetServicesData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentServicesWrapper
