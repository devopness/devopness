import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import type { NavigateHistoryProps } from 'src/hooks/useLocation'
import useLocation from 'src/hooks/useLocation'
import { useConfigFiles } from 'src/redux/configuration-files'

export interface ConfigFileWrapperProps {
  configFileId: string
}

const ConfigFileWrapper = ({
  configFileId,
  children,
}: PropsWithChildren<ConfigFileWrapperProps>) => {
  const { fetchConfigFile, resetOpenedConfigFileData } = useConfigFiles()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadConfigFile() {
      if (!configFileId) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/files/[0-9]+/edit[/]?$'
        const isConfigFilesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isConfigFilesContext) {
          fetchConfigFile(Number(configFileId))
        }
      }

      return function cleanupConfigFile() {
        resetOpenedConfigFileData()
      }
    },
    [
      hookLocation,
      configFileId,
    ]
  )

  return children
}

export default ConfigFileWrapper
