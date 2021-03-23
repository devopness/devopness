/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { daemons } from '../../../services/devopness'

import {
  // Actions
  fetchDaemonsByProjectIdDone,
  fetchDaemonsByProjectIdError,
  fetchListEnvironmentDaemonsDone,
  fetchListEnvironmentDaemonsError,
  fetchDaemonByIdDone,
  fetchDaemonByIdError,
  addDaemonsDone,
  addDaemonsError,
  updateDaemonDone,
  updateDaemonError,
  deleteDaemonDone,
  deleteDaemonError,

  // Types
  FETCH_DAEMONS_BY_PROJECT_ID,
  FETCH_LIST_ENVIRONMENT_DAEMONS,
  FETCH_DAEMON_BY_ID,
  ADD_DAEMONS,
  UPDATE_DAEMON,
  DELETE_DAEMON,
} from './constants'

export const fetchDaemonsByProjectId = action$ => action$.pipe(
  ofType(FETCH_DAEMONS_BY_PROJECT_ID),
  mergeMap(action =>
    daemons.fetchDaemonsByProjectId(
      action.payload.params.projectId,
      fetchDaemonsByProjectIdDone,
      fetchDaemonsByProjectIdError,
    )),
)

export const fetchListEnvironmentDaemons = action$ => action$.pipe(
  ofType(FETCH_LIST_ENVIRONMENT_DAEMONS),
  mergeMap(action =>
    daemons.fetchListEnvironmentDaemons(
      action.payload.params.environmentId,
      fetchListEnvironmentDaemonsDone,
      fetchListEnvironmentDaemonsError,
    )),
)

export const fetchDaemonById = action$ => action$.pipe(
  ofType(FETCH_DAEMON_BY_ID),
  mergeMap(action =>
    daemons.fetchDaemonById(
      action.payload.params.daemonId,
      fetchDaemonByIdDone,
      fetchDaemonByIdError,
    )),
)

export const addDaemons = action$ => action$.pipe(
  ofType(ADD_DAEMONS),
  mergeMap(action =>
    daemons.addDaemons(
      action.payload.params.projectId,
      action.payload.params.data,
      addDaemonsDone,
      addDaemonsError,
    )),
)

export const updateDaemon = action$ => action$.pipe(
  ofType(UPDATE_DAEMON),
  mergeMap(action =>
    daemons.updateDaemon(
      action.payload.params.data.id,
      action.payload.params.data,
      updateDaemonDone,
      updateDaemonError,
    )),
)

export const deleteDaemon = action$ => action$.pipe(
  ofType(DELETE_DAEMON),
  mergeMap(action =>
    daemons.deleteDaemon(
      action.payload.params.daemonsId,
      deleteDaemonDone,
      deleteDaemonError,
    )),
)

export default combineEpics(
  fetchDaemonsByProjectId,
  fetchListEnvironmentDaemons,
  fetchDaemonById,
  addDaemons,
  updateDaemon,
  deleteDaemon,
)
