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
  fetchTasksDone,
  fetchTasksError,
  addTasksDone,
  addTasksError,
  deleteTasksDone,
  deleteTasksError,

  // Types
  FETCH_TASKS,
  ADD_TASKS,
  DELETE_TASKS,
} from './constants'

export const fetchTasks = action$ => action$.pipe(
  ofType(FETCH_TASKS),
  tap(console.log),
  mergeMap(action =>
    api.fetchTasks(
      action.payload.projectId,
      fetchTasksDone,
      fetchTasksError,
    )),
)

export const addTasks = action$ => action$.pipe(
  ofType(ADD_TASKS),
  tap(console.log),
  mergeMap(action =>
    api.addTasks(
      action.payload.projectId,
      action.payload.data,
      addTasksDone,
      addTasksError,
    )),
)

export const deleteTasks = action$ => action$.pipe(
  ofType(DELETE_TASKS),
  tap(console.log),
  mergeMap(action =>
    api.deleteTasks(
      action.payload.projectId,
      action.payload.keyId,
      () => deleteTasksDone(action.payload.keyId),
      deleteTasksError,
    )),
)

export default combineEpics(
  fetchTasks,
  addTasks,
  deleteTasks,
)
