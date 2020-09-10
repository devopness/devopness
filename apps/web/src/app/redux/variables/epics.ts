import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from '../../helpers/redux'

import { Actions } from './constants'

import { variables } from '../../../services/devopness'

import {
  // Actions
  fetchApplicationVariablesDone,
  fetchApplicationVariablesError,
  addVariableToApplicationDone,
  addVariableToApplicationError,
  deleteApplicationVariablesDone,
  deleteApplicationVariablesError,

  // Types
  FETCH_APPLICATION_VARIABLE,
  ADD_VARIABLE_APPLICATION,
  DELETE_APPLICATION_VARIABLE,
} from './constants'

export const fetchApplicationVariables = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_APPLICATION_VARIABLE),
  mergeMap<CreateActionProps, any>(action => variables.listApplicationVariables(
    action.payload?.applicationId,
    fetchApplicationVariablesDone,
    fetchApplicationVariablesError,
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
  addVariableToApplication,
  deleteVariable,
)
