/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import {
  ofType,
  combineEpics,
  ActionsObservable
} from 'redux-observable'
import {
  debounceTime,
  mergeMap,
} from 'rxjs/operators'

import { servers } from '../../services/devopness'

import {
  Actions,
  fetchServerByIdDone,
  fetchServerByIdError,
  fetchServersByProjectIdDone,
  fetchServersByProjectIdError,
  fetchConnectionCommandDone,
  fetchConnectionCommandError,
  addServerToProjectDone,
  addServerToProjectError,
  updateServerDone,
  updateServerError,

  // Types
  FETCH_SERVER_BY_ID,
  FETCH_SERVERS_BY_PROJECT_ID,
  FETCH_CONNECTION_COMMAND,
  ADD_SERVER,
  UPDATE_SERVER,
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

export const updateServer = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(UPDATE_SERVER),
  mergeMap(action =>
    servers.updateServer(
      action.payload.serverId,
      action.payload.serverUpdate,
      updateServerDone,
      updateServerError,
    )),
)

export default combineEpics(
  fetchServerById,
  fetchServersByProjectId,
  fetchConnectionCommand,
  addServerToProject,
  updateServer
)
