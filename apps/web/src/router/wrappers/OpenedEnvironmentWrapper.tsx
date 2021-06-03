import { PropsWithChildren, useEffect } from 'react'

import { useEnvironments } from '../../redux/environments'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedEnvironmentWrapperProps {
  projectId: number
  environmentId: number
}

const OpenedEnvironmentWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<OpenedEnvironmentWrapperProps>) => {
  const { fetchEnvironmentById, resetEnvironmentData } = useEnvironments()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironment() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/environments/[0-9]+'
        const isEnvironmentContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isEnvironmentContext) {
          fetchEnvironmentById(environmentId)
        }
      }

      return function cleanupEnvironment() {
        resetEnvironmentData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default OpenedEnvironmentWrapper
