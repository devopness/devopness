/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { tap, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  fetchSSHKeysDone,
  fetchSSHKeysError,
  addSSHKeysDone,
  addSSHKeysError,
  deleteSSHKeysDone,
  deleteSSHKeysError,

  // Types
  FETCH_SSH_KEYS,
  ADD_SSH_KEYS,
  DELETE_SSH_KEYS,
} from './constants'

export const fetchSSHKeys = action$ => action$.pipe(
  ofType(FETCH_SSH_KEYS),
  tap(console.log),
  mergeMap(action =>
    api.fetchSSHKeys(
      action.payload.projectId,
      fetchSSHKeysDone,
      fetchSSHKeysError,
    )),
)

export const addSSHKeys = action$ => action$.pipe(
  ofType(ADD_SSH_KEYS),
  tap(console.log),
  mergeMap(action =>
    api.addSSHKeys(
      action.payload.projectId,
      action.payload.data,
      addSSHKeysDone,
      addSSHKeysError,
    )),
)

export const deleteSSHKeys = action$ => action$.pipe(
  ofType(DELETE_SSH_KEYS),
  tap(console.log),
  mergeMap(action =>
    api.deleteSSHKeys(
      action.payload.projectId,
      action.payload.keyId,
      () => deleteSSHKeysDone(action.payload.keyId),
      deleteSSHKeysError,
    )),
)

export default combineEpics(
  fetchSSHKeys,
  addSSHKeys,
  deleteSSHKeys,
)
