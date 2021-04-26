import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useServices } from 'src/redux/services'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentServicesWrapperProps {
  environmentId: string
}

const EnvironmentServicesWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentServicesWrapperProps>) => {
  const { fetchListEnvironmentServices, resetServicesData } = useServices()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentServices() {
      if (!environmentId || isNaN(Number(environmentId))) {
        navigate('/404')
      } else {
        const regexContext = 'environments/[0-9]+/services[/]?$'

        const isServicesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )

        if (isServicesContext) {
          fetchListEnvironmentServices(Number(environmentId))
        }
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
