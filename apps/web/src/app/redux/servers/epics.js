/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import {
  timer,
  from
} from 'rxjs'
import {
  ofType,
  combineEpics
} from 'redux-observable'
import {
  debounceTime,
  tap,
  mergeMap,
  map,
  switchMap,
  takeUntil
} from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  SECONDS,
  // Actions
  createServerDone,
  createServerError,
  getConnectionCommandDone,
  getConnectionCommandError,
  fetchServersDone,
  fetchServersError,

  // Types
  CREATE_SERVER,
  FETCH_SERVERS,
  GET_CONNECTION_COMMAND,
  START_STATUS_POOLING,
  STOP_STATUS_POOLING,
} from './constants'

export const poolingServerStatus = action$ => {
  const stopPolling$ = action$.pipe(
    ofType(STOP_STATUS_POOLING)
  )

  return action$.pipe(
    ofType(START_STATUS_POOLING),
    map(action => action.payload),
    mergeMap(id =>
      timer(0, SECONDS * 1000).pipe(
        takeUntil(stopPolling$),
        switchMap(() => from(api.getServerDetails({
          id
        },
        createServerDone,
        createServerError,
        ))),
      )
    )
  )
}

export const createServer = action$ => action$.pipe(
  ofType(CREATE_SERVER),
  tap(console.log),
  debounceTime(300),
  map(action => action.payload),
  mergeMap(body =>
    api.createServer({
      hostname: body.serverSpecs.name,
      ip_address: body.credentials.ip,
      ssh_port: body.credentials.port,
      blueprint: {
        providers: [{
          name: 'self-hosted'
        }],
        databases: body.database.mysql
          ? [{ name: 'mysql' }]
          : [],
        tools: body.databaseManager
          ? [{ name: 'phpmyadmin' }]
          : [],
      }
    },
    createServerDone,
    createServerError,
    )
  )
)

export const getServers = action$ => action$.pipe(
  ofType(FETCH_SERVERS),
  tap(console.log),
  debounceTime(300),
  map(action => action.payload),
  mergeMap(body =>
    api.getServers(
      fetchServersDone,
      fetchServersError,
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
  poolingServerStatus,
  getServers,
)
