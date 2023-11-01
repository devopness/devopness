import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'

export interface ApplicationDeploymentsWrapperProps {
  applicationId: string
}

const ApplicationDeploymentsWrapper = ({
  applicationId,
  children,
}: PropsWithChildren<ApplicationDeploymentsWrapperProps>) => {
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(() => {
    if (!applicationId || isNaN(Number(applicationId))) {
      hookLocation.navigate('/404')
    }
  }, [
    hookLocation,
    applicationId,
  ])

  return children
}

export default ApplicationDeploymentsWrapper
