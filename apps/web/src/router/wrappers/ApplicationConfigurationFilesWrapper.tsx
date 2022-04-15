import { PropsWithChildren, useEffect } from 'react'

import { useConfigFiles } from 'src/redux/configuration-files'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'
// import useQuery from 'src/hooks/useQuery'
import { getPagingQueryParameters } from 'src/helpers/pagination'
export interface ApplicationConfigFilesWrapperProps {
  applicationId: string
}

const ApplicationConfigurationFilesWrapper = ({
  applicationId,
  children,
}: PropsWithChildren<ApplicationConfigFilesWrapperProps>) => {
  const { fetchApplicationConfigFiles, resetConfigFilesData } = useConfigFiles()
  const hookLocation: NavigateHistoryProps = useLocation()

  const handleFetchApplicationConfigFiles = () => {
    const urlSearchParams: URLSearchParams = new URLSearchParams(
      hookLocation.location.search
    )
    let pagination
    if (urlSearchParams) {
      pagination = getPagingQueryParameters(urlSearchParams)
    }
    fetchApplicationConfigFiles(Number(applicationId), pagination)
  }

  useEffect(
    function loadApplicationConfigFiles() {
      if (!applicationId || isNaN(Number(applicationId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = 'applications/[0-9]+/files[/]?$'
        const isConfigFilesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isConfigFilesContext) {
          handleFetchApplicationConfigFiles()
        }
      }

      return function cleanupApplicationConfigFIles() {
        resetConfigFilesData()
      }
    },
    [hookLocation, applicationId]
  )

  return children
}

export default ApplicationConfigurationFilesWrapper
