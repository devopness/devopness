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
  UPDATE_ENVIRONMENT,
  FETCH_ENVIRONMENTS_BY_PROJECT_ID,
  FETCH_ENVIRONMENTS_BY_ID,
  DELETE_ENVIRONMENT_BY_ID,
  LINK_SERVERS,

  // actionCreators
  addEnvironmentDone,
  addEnvironmentError,
  updateEnvironmentDone,
  updateEnvironmentError,
  fetchEnvironmentsByProjectIdDone,
  fetchEnvironmentsByProjectIdError,
  fetchEnvironmentsByIdDone,
  fetchEnvironmentsByIdError,
  deleteEnvironmentByIdDone,
  deleteEnvironmentByIdError,
  linkServersDone,
  linkServersError,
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

export const updateEnvironment = action$ => action$.pipe(
  ofType(UPDATE_ENVIRONMENT),
  mergeMap(action =>
    api.updateEnvironment(
      action.payload.data,
      updateEnvironmentDone,
      updateEnvironmentError,
    )
  ),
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

export const fetchEnvironmentById = action$ => action$.pipe(
  ofType(FETCH_ENVIRONMENTS_BY_ID),
  mergeMap(action =>
    api.fetchEnvironmentById(
      action.payload,
      fetchEnvironmentsByIdDone,
      fetchEnvironmentsByIdError,
    )),
)

export const linkServers = action$ => action$.pipe(
  ofType(LINK_SERVERS),
  mergeMap(action =>
    api.setServerLinkedToTheEnvironment(
      action.payload.environmentId,
      action.payload.data,
      linkServersDone,
      linkServersError,
    )
  )
)

export default combineEpics(
  addEnvironment,
  updateEnvironment,
  fetchEnvironmentsByProjectId,
  fetchEnvironmentById,
  deleteEnvironmentById,
  linkServers,
)
