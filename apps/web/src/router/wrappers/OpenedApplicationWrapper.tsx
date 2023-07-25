import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import { useApplications } from 'src/app/redux/applications'
import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'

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
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/applications/[0-9]+'
        const isApplicationContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isApplicationContext) {
          fetchApplicationById(Number(applicationId))
        }
      }

      return function cleanupApplication() {
        resetOpenedApplication()
      }
    },
    [
      hookLocation,
      applicationId,
    ]
  )

  return children
}

export default OpenedApplicationWrapper
