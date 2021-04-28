import { PropsWithChildren, useEffect } from 'react'

import { useVariables } from 'src/redux/variables'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface VariableWrapperProps {
  variableId: string
}

const VariableWrapper = ({
  variableId,
  children,
}: PropsWithChildren<VariableWrapperProps>) => {
  const { fetchVariable, resetOpenedVariableData } = useVariables()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(
    function loadVariable() {
      if (!variableId) {
        hookLocation.navigate('/404')
      } else {
        const regexContext = '/variables/[0-9]+/edit[/]?$'
        const isVariablesContext = Boolean(
          hookLocation.location.pathname.match(regexContext)
        )
        if (isVariablesContext) {
          fetchVariable(Number(variableId))
        }
      }

      return function cleanupVariable() {
        resetOpenedVariableData()
      }
    },
    [hookLocation, variableId]
  )

  return children
}

export default VariableWrapper
