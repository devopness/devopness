/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { sshKeys } from 'app/services/devopness'

// fetchCronJobsByProjectIdDone,
// fetchCronJobsByProjectIdError,
// fetchCronJobsByIdDone,
// fetchCronJobsByIdError,
// addCronJobsDone,
// addCronJobsError,
// deleteCronJobsDone,
// deleteCronJobsError,

// // Types
// FETCH_CRON_JOBS_BY_PROJECT_ID,
// FETCH_CRON_JOBS_BY_ID,
// ADD_CRON_JOBS,
// DELETE_CRON_JOBS,

import {
  // Actions
  fetchSSHKeysByProjectIdDone,
  fetchSSHKeysByProjectIdError,
  fetchSSHKeysByIdDone,
  fetchSSHKeysByIdError,
  addSSHKeysDone,
  addSSHKeysError,
  deleteSSHKeysDone,
  deleteSSHKeysError,

  // Types
  FETCH_SSH_KEYS_BY_PROJECT_ID,
  ADD_SSH_KEYS,
  DELETE_SSH_KEYS,
  FETCH_SSH_KEYS_BY_ID
} from './constants'

export const fetchSSHKeysByProjectId = action$ => action$.pipe(
  ofType(FETCH_SSH_KEYS_BY_PROJECT_ID),
  mergeMap(action =>
    sshKeys.fetchSSHKeysByProjectId(
      action.payload.projectId,
      fetchSSHKeysByProjectIdDone,
      fetchSSHKeysByProjectIdError,
    )),
)

export const fetchSSHKeysById = action$ => action$.pipe(
  ofType(FETCH_SSH_KEYS_BY_ID),
  mergeMap(action =>
    sshKeys.fetchSSHKeysById(
      action.payload.sshKeyId,
      fetchSSHKeysByIdDone,
      fetchSSHKeysByIdError,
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
  fetchSSHKeysByProjectId,
  addSSHKeys,
  deleteSSHKeys,
  fetchSSHKeysById
)
