import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../app/hooks/notification'

import reducer, { initialState, InitialStateVariables } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'

export {
  epics,
  reducer,
  initialState
}

export const useVariables = () => {
  const state = useSelector<InitialStateRoot, InitialStateVariables>(state => state.variables)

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
    fetchApplicationVariables: () => dispatch(actionCreators.fetchApplicationVariables({
      applicationId
    })),
    getVariable: (variableId: number) => dispatch(actionCreators.getVariable({
      variableId
    })),
    addVariableToApplication: (applicationVariableCreate: SdkModels.VariableCreate) => {
      return dispatch(actionCreators.addVariableToApplication({
        applicationId,
        applicationVariableCreate
      }))
    },
    updateApplicationVariable: (variableId: number, variableData: SdkModels.VariableUpdate) => {
      return dispatch(actionCreators.updateApplicationVariable({
        variableId,
        variableData
      }))
    },
    deleteVariable: (variableId: number) => dispatch(actionCreators.deleteApplicationVariables({
      variableId
    })),
    resetVariableStateSuccess: () => dispatch(actionCreators.resetVariableStateSuccess()),
    resetVariableStateError: () => dispatch(actionCreators.resetVariableStateError()),
    resetOpenedVariableData: () => dispatch(actionCreators.resetOpenedVariableData()),
    resetVariablesData: () => dispatch(actionCreators.resetVariablesData()),
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetVariableStateError(), state.variables.error, getTypeError(state.variables.error))
  useNotificationWithEffect(() => actions.resetVariableStateSuccess(), state.variables.success, 'success')
  useNotificationWithEffect(() => actions.resetVariableStateSuccess(), state.openedVariable.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
