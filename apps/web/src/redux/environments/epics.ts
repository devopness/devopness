/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { environments } from '../../services/devopness'
import {
  Actions,
  // constants
  ADD_ENVIRONMENTS,
  FETCH_ENVIRONMENT_BY_ID,
  DELETE_ENVIRONMENT_BY_ID,

  // actionCreators
  addEnvironmentDone,
  addEnvironmentError,
  fetchEnvironmentByIdDone,
  fetchEnvironmentByIdError,
  deleteEnvironmentByIdDone,
  deleteEnvironmentByIdError,
} from './constants'

export const addEnvironment = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(ADD_ENVIRONMENTS),
    mergeMap<CreateActionProps, any>((action) =>
      environments.addEnvironment(
        action.payload.projectId,
        action.payload.data,
        addEnvironmentDone,
        addEnvironmentError
      )
    )
  )

export const deleteEnvironmentById = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(DELETE_ENVIRONMENT_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      environments.deleteEnvironmentById(
        action.payload,
        () => deleteEnvironmentByIdDone(action.payload),
        deleteEnvironmentByIdError
      )
    )
  )

export const fetchEnvironmentById = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ENVIRONMENT_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      environments.fetchEnvironmentById(
        action.payload,
        fetchEnvironmentByIdDone,
        fetchEnvironmentByIdError
      )
    )
  )

export default combineEpics(
  addEnvironment,
  fetchEnvironmentById,
  deleteEnvironmentById
)
