import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../hooks/notification'

import reducer, { initialState, InitialStateVariables } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'

export { epics, reducer, initialState }

interface PaginateProps {
  page?: number
  perPage?: number
}

export const useVariables = () => {
  const state = useSelector<InitialStateRoot, InitialStateVariables>(
    (state) => state.variables
  )

  const dispatch = useDispatch()

  const actions = {
    fetchApplicationVariables: (
      applicationId: number,
      pagination?: PaginateProps
    ) => {
      return dispatch(
        actionCreators.fetchApplicationVariables({
          params: {
            applicationId,
            pagination: { ...(pagination || {}) },
          },
        })
      )
    },
    fetchVariable: (variableId: number) =>
      dispatch(
        actionCreators.fetchVariable({
          params: { variableId },
        })
      ),
    addVariableToApplication: (
      applicationId: number,
      applicationVariableCreate: SdkModels.VariableCreate
    ) => {
      return dispatch(
        actionCreators.addVariableToApplication({
          params: { applicationId, applicationVariableCreate },
        })
      )
    },
    updateApplicationVariable: (
      variableId: number,
      variableData: SdkModels.VariableUpdate
    ) => {
      return dispatch(
        actionCreators.updateApplicationVariable({
          params: { variableId, variableData },
        })
      )
    },
    deleteVariable: (variableId: number) =>
      dispatch(
        actionCreators.deleteApplicationVariables({
          params: { variableId },
        })
      ),
    resetVariableStateSuccess: () =>
      dispatch(actionCreators.resetVariableStateSuccess()),
    resetVariableStateError: () =>
      dispatch(actionCreators.resetVariableStateError()),
    resetVariablesData: () => dispatch(actionCreators.resetVariablesData()),
    resetOpenedVariableData: () =>
      dispatch(actionCreators.resetOpenedVariableData()),
    resetOpenedVariableSuccess: () =>
      dispatch(actionCreators.resetOpenedVariableSuccess()),
    resetOpenedVariableError: () =>
      dispatch(actionCreators.resetOpenedVariableError()),
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(
    actions.resetVariableStateError,
    state.variables.error,
    getTypeError(state.variables.error)
  )
  useNotificationWithEffect(
    actions.resetVariableStateSuccess,
    state.variables.success,
    'success'
  )
  useNotificationWithEffect(
    actions.resetOpenedVariableSuccess,
    state.openedVariable.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
