/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import {
  ofType,
  combineEpics
} from 'redux-observable'
import {
  debounceTime,
  mergeMap,
  map,
} from 'rxjs/operators'

import { servers } from '../../../services/devopness'

import {
  // Actions
  createServerDone,
  createServerError,
  getConnectionCommandDone,
  getConnectionCommandError,
  fetchServersByProjectIdDone,
  fetchServersByProjectIdError,

  // Types
  CREATE_SERVER,
  FETCH_SERVERS_BY_PROJECT_ID,
  GET_CONNECTION_COMMAND,
  FETCH_SERVER_BY_ID,
  setOpenedServer,
  fetchServerByIdError,
  DELETE_SERVERS,
  deleteServersDone,
  deleteServersError,
} from './constants'

export const createServer = action$ => action$.pipe(
  ofType(CREATE_SERVER),
  mergeMap(action =>
    servers.createServer(
      action.payload.projectId,
      action.payload.data,
      createServerDone,
      createServerError,
    )),
)

export const fetchServersByProjectId = action$ => action$.pipe(
  ofType(FETCH_SERVERS_BY_PROJECT_ID),
  map(action => action.payload),
  mergeMap(projectId =>
    servers.getServersByProjectId(
      projectId,
      fetchServersByProjectIdDone,
      fetchServersByProjectIdError,
    )
  )
)

export const getServerCommand = action$ => action$.pipe(
  ofType(GET_CONNECTION_COMMAND),
  debounceTime(300),
  mergeMap((action) =>
    servers.getServerPendingCommands(
      action.payload,
      getConnectionCommandDone,
      getConnectionCommandError,
    )
  )
)

export const getServerById = action$ => action$.pipe(
  ofType(FETCH_SERVER_BY_ID),
  mergeMap((action) =>
    servers.getServerDetails(
      action.payload,
      setOpenedServer,
      fetchServerByIdError
    )
  )
)

export const deleteServers = action$ => action$.pipe(
  ofType(DELETE_SERVERS),
  mergeMap(action =>
    servers.deleteServer(
      action.payload,
      () => deleteServersDone(action.payload),
      deleteServersError,
    )),
)

export default combineEpics(
  createServer,
  getServerCommand,
  getServerById,
  deleteServers,
  fetchServersByProjectId
)
