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

import { servers } from 'app/services/devopness'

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
    servers.getServerPendingCommands({
      id: action.payload
    },
    getConnectionCommandDone,
    getConnectionCommandError,
    )
  )
)

export default combineEpics(
  createServer,
  getServerCommand,
  fetchServersByProjectId
)
