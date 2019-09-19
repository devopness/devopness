/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'app/redux/ssh-keys/redux-observable'
import { tap, mergeMap } from 'app/redux/ssh-keys/rxjs/operators'

import api from 'app/redux/ssh-keys/app/helpers/api'

import {
  // Actions
  fetchSshKeysDone,
  fetchSshKeysError,
  addSshKeysDone,
  addSshKeysError,
  deleteSshKeysDone,
  deleteSshKeysError,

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
      fetchSshKeysDone,
      fetchSshKeysError,
    )),
)

export const addSSHKeys = action$ => action$.pipe(
  ofType(ADD_SSH_KEYS),
  tap(console.log),
  mergeMap(action =>
    api.addSSHKeys(
      action.payload.projectId,
      action.payload.data,
      addSshKeysDone,
      addSshKeysError,
    )),
)

export const deleteSSHKeys = action$ => action$.pipe(
  ofType(DELETE_SSH_KEYS),
  tap(console.log),
  mergeMap(action =>
    api.deleteSSHKeys(
      action.payload.projectId,
      action.payload.keyId,
      deleteSshKeysDone,
      deleteSshKeysError,
    )),
)

export default combineEpics(
  fetchSSHKeys,
  addSSHKeys,
  deleteSSHKeys,
)
