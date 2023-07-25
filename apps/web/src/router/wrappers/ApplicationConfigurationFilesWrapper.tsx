import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useConfigFiles } from 'src/redux/configuration-files'
export interface ApplicationConfigFilesWrapperProps {
  applicationId: string
}

const ApplicationConfigurationFilesWrapper = ({
  applicationId,
  children,
}: PropsWithChildren<ApplicationConfigFilesWrapperProps>) => {
  const { resetConfigFilesData } = useConfigFiles()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadApplicationConfigFiles() {
      if (!applicationId || isNaN(Number(applicationId))) {
        hookLocation.navigate('/404')
      }
      return function cleanupApplicationConfigFIles() {
        resetConfigFilesData()
      }
    },
    [
      hookLocation,
      applicationId,
    ]
  )

  return children
}

export default ApplicationConfigurationFilesWrapper
