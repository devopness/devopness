import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useSSHKeys } from 'src/app/redux/ssh-keys'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedSSHKeyWrapperProps {
  sshKeyId: string;
}

const OpenedSSHKeyWrapper = ({ children, sshKeyId }: PropsWithChildren<OpenedSSHKeyWrapperProps>) => {
  const {
    openedSSHKey,
    fetchSSHKeysById,
    resetOpenedSSHKeyData
  } = useSSHKeys()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadNetworkRule () {
    if (!sshKeyId || isNaN(Number(sshKeyId))) {
      navigate('/404')
    } else if (openedSSHKey.data === null) {
      const pathSSHKeyContext = `/ssh-keys/${sshKeyId}`
      const isSSHKeyContext = hookLocation.location.href.includes(pathSSHKeyContext)
      if (isSSHKeyContext) {
        fetchSSHKeysById(Number(sshKeyId))
      }
    }
    return function cleanupNetworkRule () {
      resetOpenedSSHKeyData()
    }
  }, [hookLocation, sshKeyId])

  if (openedSSHKey.data === null) {
    return (<Loader />)
  }

  return children
}

export default OpenedSSHKeyWrapper
