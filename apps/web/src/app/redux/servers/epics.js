/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { tap, mergeMap, map } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  setRequestErrors,
  createServerDone,
  getServerCommandDone,

  // Types
  CREATE_SERVER,
  GET_SERVER_COMMAND,
} from './constants'

export const createServer = action$ => action$.pipe(
  ofType(CREATE_SERVER),
  tap(console.log),
  map(action => action.payload),
  mergeMap(body =>
    api.createServer(
      {
        hostname: body.serverSpecs.name,
        ip_address: body.credentials.ip,
        ssh_port: body.credentials.port,
      },
      createServerDone,
      setRequestErrors,
    )
  )
)

export const getServerCommand = action$ => action$.pipe(
  ofType(GET_SERVER_COMMAND),
  tap(console.log),
  mergeMap((action) =>
    api.getServerPendingCommands(
      { id: action.payload },
      getServerCommandDone,
      setRequestErrors,
    )
  )
)

export default combineEpics(
  createServer,
  getServerCommand,
)
