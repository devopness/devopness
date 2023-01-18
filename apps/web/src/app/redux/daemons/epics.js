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
  fetchDaemonByIdDone,
  fetchDaemonByIdError,
  updateDaemonDone,
  updateDaemonError,
  deleteDaemonDone,
  deleteDaemonError,

  // Types
  FETCH_DAEMON_BY_ID,
  ADD_DAEMONS,
  UPDATE_DAEMON,
  DELETE_DAEMON,
} from './constants'

export const fetchDaemonById = (action$) =>
  action$.pipe(
    ofType(FETCH_DAEMON_BY_ID),
    mergeMap((action) =>
      daemons.fetchDaemonById(
        action.payload.params.daemonId,
        fetchDaemonByIdDone,
        fetchDaemonByIdError
      )
    )
  )

export const updateDaemon = (action$) =>
  action$.pipe(
    ofType(UPDATE_DAEMON),
    mergeMap((action) =>
      daemons.updateDaemon(
        action.payload.params.data.id,
        action.payload.params.data,
        updateDaemonDone,
        updateDaemonError
      )
    )
  )

export const deleteDaemon = (action$) =>
  action$.pipe(
    ofType(DELETE_DAEMON),
    mergeMap((action) =>
      daemons.deleteDaemon(
        action.payload.params.daemonsId,
        deleteDaemonDone,
        deleteDaemonError
      )
    )
  )

export default combineEpics(fetchDaemonById, updateDaemon, deleteDaemon)
