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
  addDaemonsDone,
  addDaemonsError,
  updateDaemonDone,
  updateDaemonError,
  fetchDaemonsByProjectIdDone,
  fetchDaemonsByProjectIdError,
  fetchDaemonByIdDone,
  fetchDaemonByIdError,
  deleteDaemonDone,
  deleteDaemonError,

  // Types
  ADD_DAEMONS,
  UPDATE_DAEMON,
  DELETE_DAEMON,
  FETCH_DAEMONS_BY_PROJECT_ID,
  FETCH_DAEMON_BY_ID
} from './constants'

export const fetchDaemonsByProjectId = action$ => action$.pipe(
  ofType(FETCH_DAEMONS_BY_PROJECT_ID),
  mergeMap(action =>
    daemons.fetchDaemonsByProjectId(
      action.payload,
      fetchDaemonsByProjectIdDone,
      fetchDaemonsByProjectIdError,
    )),
)

export const fetchDaemonById = action$ => action$.pipe(
  ofType(FETCH_DAEMON_BY_ID),
  mergeMap(action =>
    daemons.fetchDaemonById(
      action.payload,
      fetchDaemonByIdDone,
      fetchDaemonByIdError,
    )),
)

export const addDaemons = action$ => action$.pipe(
  ofType(ADD_DAEMONS),
  mergeMap(action =>
    daemons.addDaemons(
      action.payload.projectId,
      action.payload.data,
      addDaemonsDone,
      addDaemonsError,
    )),
)

export const updateDaemon = action$ => action$.pipe(
  ofType(UPDATE_DAEMON),
  mergeMap(action =>
    daemons.updateDaemon(
      action.payload.data.id,
      action.payload.data,
      updateDaemonDone,
      updateDaemonError
    ))
)

export const deleteDaemon = action$ => action$.pipe(
  ofType(DELETE_DAEMON),
  mergeMap(action =>
    daemons.deleteDaemon(
      action.payload,
      () => deleteDaemonDone(action.payload),
      deleteDaemonError,
    )),
)

export default combineEpics(
  fetchDaemonsByProjectId,
  addDaemons,
  updateDaemon,
  deleteDaemon,
  fetchDaemonById
)
