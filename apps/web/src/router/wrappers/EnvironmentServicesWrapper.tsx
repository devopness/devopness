import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useServices } from 'src/redux/services'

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
    [
      hookLocation,
      environmentId,
    ]
  )

  return children
}

export default EnvironmentServicesWrapper
