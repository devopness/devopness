import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../hooks/notification'

import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const useVariables = () => {
  const state = useSelector<InitialState, any>(state => state.variables)
  const { variables } = state

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const applicationId = getParameter('/applications/[0-9]+')

  const dispatch = useDispatch()
  const actions = {
    fetchApplicationVariables: () => dispatch(actionCreators.fetchApplicationVariables({ applicationId })),
    addVariableToApplication: (applicationVariableCreate: SdkModels.ApplicationVariableCreate) => dispatch(actionCreators.addVariableToApplication({ applicationId, applicationVariableCreate })),
    resetApplicationVariablesDone: () => dispatch(actionCreators.resetApplicationVariablesDone()),
    resetApplicationVariablesError: () => dispatch(actionCreators.resetApplicationVariablesError()),
    deleteVariable: (variableId: number) => dispatch(actionCreators.deleteApplicationVariables({ variableId })),
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetApplicationVariablesDone(), variables.error, getTypeError(variables.error))
  useNotificationWithEffect(() => actions.resetApplicationVariablesError(), variables.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
