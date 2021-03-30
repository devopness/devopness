import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from 'src/app/components/core/Loader'
import { usePipelines } from 'src/redux/pipelines'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ApplicationPipelinesWrapperProps {
  applicationId: string;
}

const ApplicationPipelinesWrapper = ({ applicationId, children }: PropsWithChildren<ApplicationPipelinesWrapperProps>) => {
  const {
    pipelines,
    fetchApplicationPipelines,
    resetApplicationPipelinesData
  } = usePipelines()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadApplicationPipelines() {
    if (!applicationId) {
      navigate('/404')
    } else if (pipelines.data === null) {
      const pathPipelinesContext = `/applications/${applicationId}/pipeline`
      const isPipelinesContext = hookLocation.location.href.includes(pathPipelinesContext)
      if (isPipelinesContext) {
        fetchApplicationPipelines(Number(applicationId))
      }
    }

    return function cleanupApplicationPipelines() {
      resetApplicationPipelinesData()
    }
  }, [hookLocation, applicationId])

  return children
}

export default ApplicationPipelinesWrapper
