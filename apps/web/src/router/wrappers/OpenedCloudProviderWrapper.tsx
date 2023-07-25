import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import { navigate } from '@reach/router'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useCloudProviders } from 'src/redux/cloud-providers'

interface OpenedCloudProviderWrapperProps {
  credentialId: string
}

const OpenedCloudProviderWrapper = ({
  children,
  credentialId,
}: PropsWithChildren<OpenedCloudProviderWrapperProps>) => {
  const { openedCredential, fetchCredentialById, resetOpenedCredentialData } =
    useCloudProviders()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadCloudProvider() {
      if (!credentialId) {
        navigate('/404')
      } else if (openedCredential.data === null) {
        fetchCredentialById(Number(credentialId))
      }

      return function cleanupCloudProvider() {
        resetOpenedCredentialData()
      }
    },
    [
      hookLocation,
      credentialId,
    ]
  )

  return children
}

export default OpenedCloudProviderWrapper
