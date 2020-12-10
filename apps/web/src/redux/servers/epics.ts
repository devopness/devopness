/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import {
  ofType,
  combineEpics, ActionsObservable
} from 'redux-observable'
import {
  debounceTime,
  mergeMap,
  map,
} from 'rxjs/operators'

import { servers } from '../../services/devopness'

import {
  Actions,
  addServerToProjectDone,
  addServerToProjectError,
  fetchConnectionCommandDone,
  fetchConnectionCommandError,
  fetchServersByProjectIdDone,
  fetchServersByProjectIdError,
  fetchServerByIdDone,
  fetchServerByIdError,

  // Types
  ADD_SERVER,
  FETCH_SERVERS_BY_PROJECT_ID,
  FETCH_CONNECTION_COMMAND,
  FETCH_SERVER_BY_ID,
} from './constants'

export const fetchServerById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_SERVER_BY_ID),
  mergeMap(action =>
    servers.fetchServerbyId(
      action.payload,
      fetchServerByIdDone,
      fetchServerByIdError
    )
  )
)

export const fetchServersByProjectId = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_SERVERS_BY_PROJECT_ID),
  mergeMap(action =>
    servers.fetchServersByProjectId(
      action.payload,
      fetchServersByProjectIdDone,
      fetchServersByProjectIdError,
    )
  )
)

export const fetchConnectionCommand = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_CONNECTION_COMMAND),
  debounceTime(300),
  mergeMap((action) =>
    servers.fetchServerPendingCommands(
      action.payload,
      fetchConnectionCommandDone,
      fetchConnectionCommandError,
    )
  )
)

export const addServerToProject = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_SERVER),
  mergeMap(action =>
    servers.addServerToProject(
      action.payload.projectId,
      action.payload.createServerData,
      addServerToProjectDone,
      addServerToProjectError,
    )),
)

export default combineEpics(
  fetchServerById,
  fetchServersByProjectId,
  fetchConnectionCommand,
  addServerToProject,
)
