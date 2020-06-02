/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { sshKeys } from 'app/services/devopness'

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
  mergeMap(action =>
    sshKeys.fetchSSHKeys(
      action.payload.projectId,
      fetchSSHKeysDone,
      fetchSSHKeysError,
    )),
)

export const addSSHKeys = action$ => action$.pipe(
  ofType(ADD_SSH_KEYS),
  mergeMap(action =>
    sshKeys.addSSHKeys(
      action.payload.projectId,
      action.payload.data,
      addSSHKeysDone,
      addSSHKeysError,
    )),
)

export const deleteSSHKeys = action$ => action$.pipe(
  ofType(DELETE_SSH_KEYS),
  mergeMap(action =>
    sshKeys.deleteSSHKeys(
      action.payload,
      () => deleteSSHKeysDone(action.payload),
      deleteSSHKeysError,
    )),
)

export default combineEpics(
  fetchSSHKeys,
  addSSHKeys,
  deleteSSHKeys,
)
