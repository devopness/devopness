import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { usePipelines } from 'src/redux/pipelines'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ApplicationPipelinesWrapperProps {
  applicationId: string
}

const ApplicationPipelinesWrapper = ({
  applicationId,
  children,
}: PropsWithChildren<ApplicationPipelinesWrapperProps>) => {
  const {
    fetchApplicationPipelines,
    resetApplicationPipelinesData,
  } = usePipelines()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplicationPipelines() {
      if (!applicationId || isNaN(Number(applicationId))) {
        navigate('/404')
      } else {
        const regexContext = 'applications/[0-9]+/pipeline[/]?$'
        const isPipelinesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isPipelinesContext) {
          fetchApplicationPipelines(Number(applicationId))
        }
      }

      return function cleanupApplicationPipelines() {
        resetApplicationPipelinesData()
      }
    },
    [hookLocation, applicationId]
  )

  return children
}

export default ApplicationPipelinesWrapper
