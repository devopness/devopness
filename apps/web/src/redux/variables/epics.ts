import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from '../../helpers/redux'

import { variables } from '../../services/devopness'

import {
  // Actions
  fetchApplicationVariablesDone,
  fetchApplicationVariablesError,
  addVariableToApplicationDone,
  addVariableToApplicationError,
  deleteApplicationVariablesDone,
  deleteApplicationVariablesError,
  updateApplicationVariableDone,
  updateApplicationVariableError,
  fetchVariableDone,
  fetchVariableError,

  // Types
  FETCH_APPLICATION_VARIABLE,
  FETCH_VARIABLE,
  ADD_VARIABLE_APPLICATION,
  DELETE_APPLICATION_VARIABLE,
  UPDATE_APPLICATION_VARIABLE,
} from './constants'

export const fetchApplicationVariables = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_APPLICATION_VARIABLE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.applicationId) {
        return variables.listApplicationVariables(
          action.payload.params.applicationId,
          action.payload.params.pagination,
          fetchApplicationVariablesDone,
          fetchApplicationVariablesError
        )
      }
    })
  )

export const fetchVariable = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(FETCH_VARIABLE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.variableId) {
        return variables.getVariable(
          action.payload.params.variableId,
          fetchVariableDone,
          fetchVariableError
        )
      }
    })
  )

export const addVariableToApplication = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(ADD_VARIABLE_APPLICATION),
    mergeMap<CreateActionProps, any>((action) => {
      if (
        action.payload.params.applicationId &&
        action.payload.params.applicationVariableCreate
      ) {
        return variables.addVariableToApplication(
          action.payload.params.applicationId,
          action.payload.params.applicationVariableCreate,
          addVariableToApplicationDone,
          addVariableToApplicationError
        )
      }
    })
  )

export const updateVariable = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(UPDATE_APPLICATION_VARIABLE),
    mergeMap<CreateActionProps, any>((action) => {
      if (
        action.payload.params.variableId &&
        action.payload.params.variableData
      ) {
        return variables.updateVariable(
          action.payload.params.variableId,
          action.payload.params.variableData,
          updateApplicationVariableDone,
          updateApplicationVariableError
        )
      }
    })
  )

export const deleteVariable = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(DELETE_APPLICATION_VARIABLE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.variableId) {
        return variables.deleteVariable(
          action.payload.params.variableId,
          () =>
            deleteApplicationVariablesDone({
              data: { variableId: action.payload.params.variableId },
            }),
          deleteApplicationVariablesError
        )
      }
    })
  )

export default combineEpics(
  fetchApplicationVariables,
  fetchVariable,
  addVariableToApplication,
  deleteVariable,
  updateVariable
)
