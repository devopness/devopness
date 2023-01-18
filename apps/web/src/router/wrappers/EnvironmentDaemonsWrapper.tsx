import { PropsWithChildren, useEffect } from 'react'

import { useDaemons } from 'src/app/redux/daemons'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentDaemonsWrapperProps {
  environmentId: string
}

const EnvironmentDaemonsWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentDaemonsWrapperProps>) => {
  const { resetDaemonsData } = useDaemons()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentDaemons() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupEnvironmentDaemons() {
        resetDaemonsData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentDaemonsWrapper
