import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useSSHKeys } from 'src/app/redux/ssh-keys'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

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
        navigate('/404')
      } else {
        const pathSSHKeyContext = `/ssh-keys/${sshKeyId}`
        const isSSHKeyContext = hookLocation.location.href.includes(
          pathSSHKeyContext
        )
        if (isSSHKeyContext) {
          fetchSSHKeysById(Number(sshKeyId))
        }
      }
      return function cleanupNetworkRule() {
        resetOpenedSSHKeyData()
      }
    },
    [hookLocation, sshKeyId]
  )

  return children
}

export default OpenedSSHKeyWrapper
