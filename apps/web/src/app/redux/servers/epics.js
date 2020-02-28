/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { get } from 'lodash'
import {
  ofType,
  combineEpics
} from 'redux-observable'
import {
  debounceTime,
  tap,
  mergeMap,
  map,
} from 'rxjs/operators'

import api from 'app/helpers/api'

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
  tap(console.log),
  debounceTime(300),
  map(action => action.payload),
  mergeMap(body =>
    api.createServer(
      get(body, 'projectId'),
      {
        hostname: get(body, 'data.serverSpecs.name'),
        ip_address: get(body, 'data.credentials.ip'),
        ssh_port: get(body, 'data.credentials.port'),
        blueprint: {
          providers: [{
            name: 'self-hosted'
          }],
          databases: get(body, 'data.database.mysql')
            ? [{ name: 'mysql' }]
            : [],
          tools: get(body, 'data.databaseManager')
            ? [{ name: 'phpmyadmin' }]
            : [],
        }
      },
      createServerDone,
      createServerError,
    )
  )
)

export const fetchServersByProjectId = action$ => action$.pipe(
  ofType(FETCH_SERVERS_BY_PROJECT_ID),
  tap(console.log),
  debounceTime(300),
  map(action => action.payload),
  mergeMap(projectId =>
    api.getServersById(
      projectId,
      fetchServersByProjectIdDone,
      fetchServersByProjectIdError,
    )
  )
)

export const getServerCommand = action$ => action$.pipe(
  ofType(GET_CONNECTION_COMMAND),
  tap(console.log),
  debounceTime(300),
  mergeMap((action) =>
    api.getServerPendingCommands({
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
