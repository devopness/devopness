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
  createServerDone,
  createServerError,
  fetchConnectionCommandDone,
  fetchConnectionCommandError,
  fetchServersByProjectIdDone,
  fetchServersByProjectIdError,
  fetchServerByIdDone,
  fetchServerByIdError,

  // Types
  CREATE_SERVER,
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

export const createServer = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(CREATE_SERVER),
  mergeMap(action =>
    servers.createServer(
      action.payload.projectId,
      action.payload.createServerData,
      createServerDone,
      createServerError,
    )),
)

export default combineEpics(
  fetchServerById,
  fetchServersByProjectId,
  fetchConnectionCommand,
  createServer,
)
