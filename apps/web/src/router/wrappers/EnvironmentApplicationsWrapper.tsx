import { PropsWithChildren, useEffect } from 'react'

import { useApplications } from 'src/app/redux/applications'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface EnvironmentApplicationsWrapperProps {
  environmentId: string
}

const EnvironmentApplicationsWrapper = ({
  children,
  environmentId,
}: PropsWithChildren<EnvironmentApplicationsWrapperProps>) => {
  const {
    resetApplicationsData,
  } = useApplications()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplication() {
      if (!environmentId || isNaN(Number(environmentId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupApplication() {
        resetApplicationsData()
      }
    },
    [hookLocation, environmentId]
  )

  return children
}

export default EnvironmentApplicationsWrapper
