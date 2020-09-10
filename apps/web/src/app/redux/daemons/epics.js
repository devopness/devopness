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
  fetchDaemonsByProjectIdDone,
  fetchDaemonsByProjectIdError,
  fetchDaemonsByIdDone,
  fetchDaemonsByIdError,
  deleteDaemonsDone,
  deleteDaemonsError,

  // Types
  ADD_DAEMONS,
  DELETE_DAEMONS,
  FETCH_DAEMONS_BY_PROJECT_ID,
  FETCH_DAEMONS_BY_ID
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

export const fetchDaemonsById = action$ => action$.pipe(
  ofType(FETCH_DAEMONS_BY_ID),
  mergeMap(action =>
    daemons.fetchDaemonsById(
      action.payload,
      fetchDaemonsByIdDone,
      fetchDaemonsByIdError,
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

export const deleteDaemons = action$ => action$.pipe(
  ofType(DELETE_DAEMONS),
  mergeMap(action =>
    daemons.deleteDaemons(
      action.payload,
      () => deleteDaemonsDone(action.payload),
      deleteDaemonsError,
    )),
)

export default combineEpics(
  fetchDaemonsByProjectId,
  addDaemons,
  deleteDaemons,
  fetchDaemonsById
)
