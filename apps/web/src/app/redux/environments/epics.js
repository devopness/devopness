/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // constants
  ADD_ENVIRONMENTS,
  FETCH_ENVIRONMENTS_BY_PROJECT_ID,
  DELETE_ENVIRONMENT_BY_ID,

  // actionCreators
  addEnvironmentDone,
  addEnvironmentError,
  fetchEnvironmentsByProjectIdDone,
  fetchEnvironmentsByProjectIdError,
  deleteEnvironmentByIdDone,
  deleteEnvironmentByIdError,
} from './constants'

export const addEnvironment = action$ => action$.pipe(
  ofType(ADD_ENVIRONMENTS),
  mergeMap(action =>
    api.createEnvironment(
      action.payload.projectId,
      action.payload.data,
      addEnvironmentDone,
      addEnvironmentError,
    )
  )
)

export const fetchEnvironmentsByProjectId = action$ => action$.pipe(
  ofType(FETCH_ENVIRONMENTS_BY_PROJECT_ID),
  mergeMap(action =>
    api.fetchEnvironmentsByProjectId(
      action.payload.projectId,
      fetchEnvironmentsByProjectIdDone,
      fetchEnvironmentsByProjectIdError,
    )
  )
)

export const deleteEnvironmentById = action$ => action$.pipe(
  ofType(DELETE_ENVIRONMENT_BY_ID),
  mergeMap(action => api.deleteEnvironmentById(
    action.payload,
    () => deleteEnvironmentByIdDone(action.payload),
    deleteEnvironmentByIdError,
  )
  )
)

export default combineEpics(
  addEnvironment,
  fetchEnvironmentsByProjectId,
  deleteEnvironmentById
)
