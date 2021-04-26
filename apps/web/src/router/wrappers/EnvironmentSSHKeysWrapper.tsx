import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useSSHKeys } from 'src/app/redux/ssh-keys'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentSSHKeysWrapperProps {
  environmentId: string
}

const EnvironmentSSHKeysWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentSSHKeysWrapperProps>) => {
  const { fetchListEnvironmentSshKeys, resetSSHKeysData } = useSSHKeys()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadEnvironmentNetworkRules() {
      if (!environmentId || isNaN(Number(environmentId))) {
        navigate('/404')
      } else {
        const regexContext = 'environments/[0-9]+/ssh-keys[/]?$'
        const isSshKeysContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isSshKeysContext) {
          fetchListEnvironmentSshKeys(Number(environmentId))
        }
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
