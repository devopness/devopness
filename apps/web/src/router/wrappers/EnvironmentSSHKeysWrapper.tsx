import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'

import { useSSHKeys } from 'src/app/redux/ssh-keys'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentSSHKeysWrapperProps {
  environmentId: string;
}

const EnvironmentSSHKeysWrapper = ({ children, environmentId }: PropsWithChildren<EnvironmentSSHKeysWrapperProps>) => {
  const {
    sshKeys,
    fetchListEnvironmentSshKeys,
    resetSSHKeysData
  } = useSSHKeys()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadEnvironmentNetworkRules() {
    if (!environmentId || isNaN(Number(environmentId))) {
      navigate('/404')
    } else if (sshKeys.data === null) {
      const pathSshKeysContext = `/environments/${environmentId}/ssh-keys`
      const isSshKeysContext = hookLocation.location.href.includes(pathSshKeysContext)
      if (isSshKeysContext) {
        fetchListEnvironmentSshKeys(Number(environmentId))
      }
    }
    return function cleanupEnvironmentNetworkRules() {
      resetSSHKeysData()
    }
  }, [hookLocation, environmentId])

  if (sshKeys.data === null) {
    return (<Loader />)
  }

  return children
}

export default EnvironmentSSHKeysWrapper
