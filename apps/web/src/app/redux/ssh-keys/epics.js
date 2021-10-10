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
  fetchSSHKeysByProjectIdDone,
  fetchSSHKeysByProjectIdError,
  fetchListEnvironmentSshKeysDone,
  fetchListEnvironmentSshKeysError,
  fetchSSHKeysByIdDone,
  fetchSSHKeysByIdError,
  addSSHKeysDone,
  addSSHKeysError,
  deleteSSHKeysDone,
  deleteSSHKeysError,
  updateSSHKeysDone,
  updateSSHKeysError,

  // Types
  FETCH_SSH_KEYS_BY_PROJECT_ID,
  FETCH_LIST_ENVIRONMENT_SSH_KEYS,
  ADD_SSH_KEYS,
  DELETE_SSH_KEYS,
  UPDATE_SSH_KEYS,
  FETCH_SSH_KEYS_BY_ID,
} from './constants'

export const fetchSSHKeysByProjectId = (action$) =>
  action$.pipe(
    ofType(FETCH_SSH_KEYS_BY_PROJECT_ID),
    mergeMap((action) =>
      sshKeys.fetchSSHKeysByProjectId(
        action.payload.params.projectId,
        fetchSSHKeysByProjectIdDone,
        fetchSSHKeysByProjectIdError
      )
    )
  )

export const fetchListEnvironmentSshKeys = (action$) =>
  action$.pipe(
    ofType(FETCH_LIST_ENVIRONMENT_SSH_KEYS),
    mergeMap((action) =>
      sshKeys.fetchListEnvironmentSshKeys(
        action.payload.params.environmentId,
        fetchListEnvironmentSshKeysDone,
        fetchListEnvironmentSshKeysError
      )
    )
  )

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
        action.payload.params.projectId,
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
  fetchSSHKeysByProjectId,
  fetchListEnvironmentSshKeys,
  fetchSSHKeysById,
  addSSHKeys,
  deleteSSHKeys,
  updateSSHKeys
)
