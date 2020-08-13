import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from '../../helpers/redux'

import { Actions } from './constants'

import { variables } from '../../services/devopness'

import {
  // Actions
  fetchApplicationVariablesDone,
  fetchApplicationVariablesError,
  deleteApplicationVariablesDone,
  deleteApplicationVariablesError,

  // Types
  FETCH_APPLICATION_VARIABLE,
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
  deleteVariable,
)
