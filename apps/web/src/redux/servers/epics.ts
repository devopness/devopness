/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { debounceTime, mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { servers } from '../../services/devopness'
import {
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

export const fetchServerById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_SERVER_BY_ID),
    mergeMap((action) =>
      servers.fetchServerById(
        action.payload.params.serverId,
        fetchServerByIdDone,
        fetchServerByIdError
      )
    )
  )

export const fetchServersByProjectId = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_SERVERS_BY_PROJECT_ID),
    mergeMap((action) => {
      return servers.fetchServersByProjectId(
        action.payload.params.projectId,
        fetchServersByProjectIdDone,
        fetchServersByProjectIdError
      )
    })
  )

export const fetchConnectionCommand = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_CONNECTION_COMMAND),
    debounceTime(300),
    mergeMap((action) =>
      servers.fetchServerPendingCommands(
        action.payload.params.serverId,
        fetchConnectionCommandDone,
        fetchConnectionCommandError
      )
    )
  )

export const addServerToProject = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(ADD_SERVER),
    mergeMap((action) =>
      servers.addServerToEnvironment(
        action.payload.params.environmentId,
        action.payload.params.createServerData,
        addServerToProjectDone,
        addServerToProjectError
      )
    )
  )

export const updateServer = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(UPDATE_SERVER),
    mergeMap((action) =>
      servers.updateServer(
        action.payload.params.serverId,
        action.payload.params.serverUpdate,
        updateServerDone,
        updateServerError
      )
    )
  )

export default combineEpics(
  fetchServerById,
  fetchServersByProjectId,
  fetchConnectionCommand,
  addServerToProject,
  updateServer
)
