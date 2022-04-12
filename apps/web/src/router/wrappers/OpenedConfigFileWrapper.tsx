import { PropsWithChildren, useEffect } from 'react'

import { useVariables } from 'src/redux/variables'

import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface ConfigFileWrapperProps {
  fileId: string
}

const ConfigFileWrapper = ({
  fileId,
  children,
}: PropsWithChildren<ConfigFileWrapperProps>) => {
  const { fetchVariable, resetOpenedVariableData } = useVariables()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadVariable() {
      if (!fileId) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/files/[0-9]+/edit[/]?$'
        const isVariablesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isVariablesContext) {
          fetchVariable(Number(fileId))
        }
      }

      return function cleanupConfigFile() {
        resetOpenedVariableData()
      }
    },
    [hookLocation, fileId]
  )

  return children
}

export default ConfigFileWrapper
