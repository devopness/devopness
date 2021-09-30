import { PropsWithChildren, useEffect } from 'react'

import { useDeployments } from '../../app/redux/deployments'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ApplicationDeploymentsWrapperProps {
  applicationId: string
}

const ApplicationDeploymentsWrapper = ({
  applicationId,
  children,
}: PropsWithChildren<ApplicationDeploymentsWrapperProps>) => {
  const {
    resetApplicationDeployments,
  } = useDeployments()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplicationDeployments() {
      if (!applicationId || isNaN(Number(applicationId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupApplicationDeployments() {
        resetApplicationDeployments()
      }
    },
    [hookLocation, applicationId]
  )

  return children
}

export default ApplicationDeploymentsWrapper
