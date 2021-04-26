import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useDaemons } from 'src/app/redux/daemons'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentDaemonsWrapperProps {
  environmentId: string
}

const EnvironmentDaemonsWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentDaemonsWrapperProps>) => {
  const { fetchListEnvironmentDaemons, resetDaemonsData } = useDaemons()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentDaemons() {
      if (!environmentId || isNaN(Number(environmentId))) {
        navigate('/404')
      } else {
        const regexContext = 'environments/[0-9]+/daemons[/]?$'
        const isDaemonsContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isDaemonsContext) {
          fetchListEnvironmentDaemons(Number(environmentId))
        }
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
