/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { sshKeys } from '../../../services/devopness'
import {
  // Actions
  fetchSSHKeysByIdDone,
  fetchSSHKeysByIdError,
  addSSHKeysDone,
  addSSHKeysError,
  deleteSSHKeysDone,
  deleteSSHKeysError,
  updateSSHKeysDone,
  updateSSHKeysError,

  // Types
  ADD_SSH_KEYS,
  DELETE_SSH_KEYS,
  UPDATE_SSH_KEYS,
  FETCH_SSH_KEYS_BY_ID,
} from './constants'

export const fetchSSHKeysById = (action$) =>
  action$.pipe(
    ofType(FETCH_SSH_KEYS_BY_ID),
    mergeMap((action) =>
      sshKeys.fetchSSHKeysById(
        action.payload.params.sshKeyId,
        fetchSSHKeysByIdDone,
        fetchSSHKeysByIdError
      )
    )
  )

export const addSSHKeys = (action$) =>
  action$.pipe(
    ofType(ADD_SSH_KEYS),
    mergeMap((action) =>
      sshKeys.addSSHKeys(
        action.payload.params.environmentId,
        action.payload.params.data,
        addSSHKeysDone,
        addSSHKeysError
      )
    )
  )

export const deleteSSHKeys = (action$) =>
  action$.pipe(
    ofType(DELETE_SSH_KEYS),
    mergeMap((action) =>
      sshKeys.deleteSSHKeys(
        action.payload.params.keyId,
        deleteSSHKeysDone,
        deleteSSHKeysError
      )
    )
  )

export const updateSSHKeys = (action$) =>
  action$.pipe(
    ofType(UPDATE_SSH_KEYS),
    mergeMap((action) =>
      sshKeys.updateSSHKeys(
        action.payload.params.keyId,
        action.payload.params.data,
        updateSSHKeysDone,
        updateSSHKeysError
      )
    )
  )

export default combineEpics(
  fetchSSHKeysById,
  addSSHKeys,
  deleteSSHKeys,
  updateSSHKeys
)
