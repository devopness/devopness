/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'

import { environments } from '../../services/devopness'

import {
  Actions,
  // constants
  ADD_ENVIRONMENTS,
  FETCH_ENVIRONMENTS_BY_PROJECT_ID,
  FETCH_ENVIRONMENT_BY_ID,
  DELETE_ENVIRONMENT_BY_ID,
  LINK_SERVERS,

  // actionCreators
  addEnvironmentDone,
  addEnvironmentError,
  fetchEnvironmentByIdDone,
  fetchEnvironmentByIdError,
  deleteEnvironmentByIdDone,
  deleteEnvironmentByIdError,
  linkServersDone,
  linkServersError,
} from './constants'

export const addEnvironment = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(ADD_ENVIRONMENTS),
    mergeMap<CreateActionProps, any>((action) =>
      environments.addEnvironment(
        action.payload.projectId,
        action.payload.data,
        addEnvironmentDone,
        addEnvironmentError
      )
    )
  )

export const fetchEnvironmentsByProjectId = (
  action$: ActionsObservable<Actions>
) =>
  action$.pipe(
    ofType(FETCH_ENVIRONMENTS_BY_PROJECT_ID),
    mergeMap<CreateActionProps, any>((action) =>
      environments.fetchEnvironmentsByProjectId(action.payload.projectId)
    )
  )

export const deleteEnvironmentById = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(DELETE_ENVIRONMENT_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      environments.deleteEnvironmentById(
        action.payload,
        () => deleteEnvironmentByIdDone(action.payload),
        deleteEnvironmentByIdError
      )
    )
  )

export const fetchEnvironmentById = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(FETCH_ENVIRONMENT_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      environments.fetchEnvironmentById(
        action.payload,
        fetchEnvironmentByIdDone,
        fetchEnvironmentByIdError
      )
    )
  )

export const linkServers = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(LINK_SERVERS),
    mergeMap<CreateActionProps, any>((action) =>
      environments.setServerLinkedToTheEnvironment(
        action.payload.environmentId,
        action.payload.data,
        linkServersDone,
        linkServersError
      )
    )
  )

export default combineEpics(
  addEnvironment,
  fetchEnvironmentsByProjectId,
  fetchEnvironmentById,
  deleteEnvironmentById,
  linkServers
)
