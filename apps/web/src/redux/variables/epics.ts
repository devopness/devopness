import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from '../../app/helpers/redux'

import { variables } from '../../services/devopness'

import {
  Actions,
  // Actions
  fetchApplicationVariablesDone,
  fetchApplicationVariablesError,
  addVariableToApplicationDone,
  addVariableToApplicationError,
  deleteApplicationVariablesDone,
  deleteApplicationVariablesError,
  updateApplicationVariableDone,
  updateApplicationVariableError,
  getVariableDone,
  getVariableError,

  // Types
  FETCH_APPLICATION_VARIABLE,
  GET_VARIABLE,
  ADD_VARIABLE_APPLICATION,
  DELETE_APPLICATION_VARIABLE,
  UPDATE_APPLICATION_VARIABLE,
} from './constants'

export const fetchApplicationVariables = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_APPLICATION_VARIABLE),
  mergeMap<CreateActionProps, any>(action => variables.listApplicationVariables(
    action.payload?.applicationId,
    fetchApplicationVariablesDone,
    fetchApplicationVariablesError,
  )),
)

export const getVariable = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(GET_VARIABLE),
  mergeMap<CreateActionProps, any>(action => variables.getVariable(
    action.payload?.variableId,
    getVariableDone,
    getVariableError,
  )),
)

export const addVariableToApplication = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_VARIABLE_APPLICATION),
  mergeMap<CreateActionProps, any>(action => variables.addVariableToApplication(
    action.payload?.applicationId,
    action.payload?.applicationVariableCreate,
    addVariableToApplicationDone,
    addVariableToApplicationError,
  )),
)

export const updateVariable = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(UPDATE_APPLICATION_VARIABLE),
  mergeMap<CreateActionProps, any>(action => variables.updateVariable(
    action.payload?.variableId,
    action.payload?.variableData,
    updateApplicationVariableDone,
    updateApplicationVariableError,
  )),
)


export const deleteVariable = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(DELETE_APPLICATION_VARIABLE),
  mergeMap<CreateActionProps, any>(action => variables.deleteVariable(
    action.payload?.variableId,
    () => deleteApplicationVariablesDone({ variableId: action.payload?.variableId }),
    deleteApplicationVariablesError,
  )),
)

export default combineEpics(
  fetchApplicationVariables,
  getVariable,
  addVariableToApplication,
  deleteVariable,
  updateVariable
)
