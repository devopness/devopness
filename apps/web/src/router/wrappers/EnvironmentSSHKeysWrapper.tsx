import { PropsWithChildren, useEffect } from 'react'

import { useSSHKeys } from 'src/app/redux/ssh-keys'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentSSHKeysWrapperProps {
  environmentId: string
}

const EnvironmentSSHKeysWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentSSHKeysWrapperProps>) => {
  const { resetSSHKeysData } = useSSHKeys()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupEnvironmentNetworkRules() {
        resetSSHKeysData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentSSHKeysWrapper
