/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { daemonProcess } from 'app/services/devopness'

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

export const fetchProcessesByProjectId = action$ => action$.pipe(
  ofType(FETCH_PROCESSES_BY_PROJECT_ID),
  mergeMap(action =>
    daemonProcess.fetchProcessesByProjectId(
      action.payload,
      fetchProcessesByProjectIdDone,
      fetchProcessesByProjectIdError,
    )),
)

export const addProcess = action$ => action$.pipe(
  ofType(ADD_PROCESS),
  mergeMap(action =>
    daemonProcess.addProcess(
      action.payload.projectId,
      action.payload.data,
      addProcessDone,
      addProcessError,
    )),
)

export const deleteProcess = action$ => action$.pipe(
  ofType(DELETE_PROCESS),
  mergeMap(action =>
    daemonProcess.deleteProcess(
      action.payload,
      () => deleteProcessDone(action.payload),
      deleteProcessError,
    )),
)

export default combineEpics(
  fetchProcessesByProjectId,
  addProcess,
  deleteProcess,
)
