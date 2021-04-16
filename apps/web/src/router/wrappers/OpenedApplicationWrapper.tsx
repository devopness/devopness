import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import { useApplications } from 'src/app/redux/applications'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

interface OpenedApplicationWrapperProps {
  applicationId: string
}

const OpenedApplicationWrapper = ({
  children,
  applicationId,
}: PropsWithChildren<OpenedApplicationWrapperProps>) => {
  const { fetchApplicationById, resetOpenedApplication } = useApplications()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplication() {
      if (!applicationId || isNaN(Number(applicationId))) {
        navigate('/404')
      } else {
        const pathApplicationContext = `/applications/${applicationId}`
        const isApplicationContext = hookLocation.location.href.includes(
          pathApplicationContext
        )
        if (isApplicationContext) {
          fetchApplicationById(Number(applicationId))
        }
      }

      return function cleanupApplication() {
        resetOpenedApplication()
      }
    },
    [hookLocation, applicationId]
  )

  return children
}

export default OpenedApplicationWrapper
