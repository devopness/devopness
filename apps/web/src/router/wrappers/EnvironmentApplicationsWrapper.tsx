import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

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
    fetchListEnvironmentApplications,
    resetApplicationsData,
  } = useApplications()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplication() {
      if (!environmentId || isNaN(Number(environmentId))) {
        navigate('/404')
      } else {
        const regexContext = 'environments/[0-9]+/applications[/]?$'
        const isApplicationsContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isApplicationsContext) {
          fetchListEnvironmentApplications(Number(environmentId))
        }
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
