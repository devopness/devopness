import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import { useSSHKeys } from 'src/app/redux/ssh-keys'
import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'

interface OpenedSSHKeyWrapperProps {
  sshKeyId: string
}

const OpenedSSHKeyWrapper = ({
  children,
  sshKeyId,
}: PropsWithChildren<OpenedSSHKeyWrapperProps>) => {
  const { fetchSSHKeysById, resetOpenedSSHKeyData } = useSSHKeys()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadNetworkRule() {
      if (!sshKeyId || isNaN(Number(sshKeyId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/ssh-keys/[0-9]+'
        const isSSHKeyContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isSSHKeyContext) {
          fetchSSHKeysById(Number(sshKeyId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedSSHKeyData()
      }
    },
    [
      hookLocation,
      sshKeyId,
    ]
  )

  return children
}

export default OpenedSSHKeyWrapper
