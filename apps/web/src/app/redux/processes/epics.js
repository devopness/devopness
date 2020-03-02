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
  addProcessDone,
  addProcessError,
  fetchProcessesByProjectIdDone,
  fetchProcessesByProjectIdError,
  deleteProcessDone,
  deleteProcessError,

  // Types
  ADD_PROCESS,
  DELETE_PROCESS,
  FETCH_PROCESSES_BY_PROJECT_ID,
} from './constants'

export const fetchProcesses = action$ => action$.pipe(
  ofType(FETCH_PROCESSES_BY_PROJECT_ID),
  tap(console.log),
  mergeMap(action =>
    api.fetchProcessesByProjectId(
      action.payload,
      fetchProcessesByProjectIdDone,
      fetchProcessesByProjectIdError,
    )),
)

export const addProcess = action$ => action$.pipe(
  ofType(ADD_PROCESS),
  tap(console.log),
  mergeMap(action =>
    api.addProcess(
      action.payload.projectId,
      action.payload.data,
      addProcessDone,
      addProcessError,
    )),
)

export const deleteProcess = action$ => action$.pipe(
  ofType(DELETE_PROCESS),
  tap(console.log),
  mergeMap(action =>
    api.deleteProcess(
      action.payload.projectId,
      action.payload.keyId,
      () => deleteProcessDone(action.payload.keyId),
      deleteProcessError,
    )),
)

export default combineEpics(
  fetchProcesses,
  addProcess,
  deleteProcess,
)
