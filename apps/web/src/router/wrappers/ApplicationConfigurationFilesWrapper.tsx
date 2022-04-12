import { PropsWithChildren, useEffect } from 'react'

import { useVariables } from 'src/redux/variables'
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
  const { fetchApplicationVariables, resetVariablesData } = useVariables()
  const hookLocation: NavigateHistoryProps = useLocation()

  const handleFetchApplicationVariables = () => {
    const urlSearchParams: URLSearchParams = new URLSearchParams(
      hookLocation.location.search
    )
    let pagination
    if (urlSearchParams) {
      pagination = getPagingQueryParameters(urlSearchParams)
    }
    fetchApplicationVariables(Number(applicationId), pagination)
  }

  useEffect(
    function loadApplicationVariables() {
      if (!applicationId || isNaN(Number(applicationId))) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = 'applications/[0-9]+/files[/]?$'
        const isVariablesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isVariablesContext) {
          handleFetchApplicationVariables()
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

export default ApplicationConfigurationFilesWrapper
