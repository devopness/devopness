import { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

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
        navigate('/404')
      } else {
        const pathVariablesContext = `/variables/${variableId}`
        const isVariablesContext = hookLocation.location.href.includes(
          pathVariablesContext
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
