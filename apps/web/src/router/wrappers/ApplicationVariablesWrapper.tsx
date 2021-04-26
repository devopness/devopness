import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useVariables } from 'src/redux/variables'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ApplicationVariablesWrapperProps {
  applicationId: string
}

const ApplicationVariablesWrapper = ({
  applicationId,
  children,
}: PropsWithChildren<ApplicationVariablesWrapperProps>) => {
  const { fetchApplicationVariables, resetVariablesData } = useVariables()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplicationVariables() {
      if (!applicationId || isNaN(Number(applicationId))) {
        navigate('/404')
      } else {
        const regexContext = 'applications/[0-9]+/variables[/]?$'
        const isVariablesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isVariablesContext) {
          fetchApplicationVariables(Number(applicationId))
        }
      }

      return function cleanupApplicationVariables() {
        resetVariablesData()
      }
    },
    [hookLocation, applicationId]
  )

  return children
}

export default ApplicationVariablesWrapper
