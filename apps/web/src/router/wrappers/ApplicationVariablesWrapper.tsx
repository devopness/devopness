import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from '../../app/components/core/Loader'
import { useVariables } from 'src/redux/variables'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ApplicationVariablesWrapperProps {
  applicationId: string;
}

const ApplicationVariablesWrapper = ({ applicationId, children }: PropsWithChildren<ApplicationVariablesWrapperProps>) => {
  const {
    variables,
    fetchApplicationVariables,
    resetVariablesData
  } = useVariables()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadApplicationVariables() {
    if (!applicationId) {
      navigate('/404')
    } else if (variables.data === null) {
      const pathVariablesContext = `/applications/${applicationId}/variables`
      const isVariablesContext = hookLocation.location.href.includes(pathVariablesContext)
      if (isVariablesContext) {
        fetchApplicationVariables(Number(applicationId))
      }
    }

    return function cleanupApplicationVariables() {
      resetVariablesData()
    }
  }, [hookLocation, applicationId])

  return children
}

export default ApplicationVariablesWrapper
