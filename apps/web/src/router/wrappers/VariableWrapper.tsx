import React, { PropsWithChildren, useEffect } from 'react'
import { navigate } from '@reach/router'

import Loader from 'src/app/components/core/Loader'
import { useVariables } from 'src/redux/variables'
import useLocation, { NavigateHistoryProps } from 'src/hooks/useLocation'

export interface VariableWrapperProps {
  variableId: string;
}

const VariableWrapper = ({ variableId, children }: PropsWithChildren<VariableWrapperProps>) => {
  const {
    openedVariable,
    fetchVariable,
    resetOpenedVariableData
  } = useVariables()
  const hookLocation: NavigateHistoryProps = useLocation()

  useEffect(function loadVariable() {
    if (!variableId) {
      navigate('/404')
    } else if (openedVariable.data === null) {
      fetchVariable(Number(variableId))
    }

    return function cleanupVariable() {
      resetOpenedVariableData()
    }
  }, [hookLocation, variableId])

  if (openedVariable.data === null) {
    return <Loader />
  }

  return children
}

export default VariableWrapper
