/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap, throttleTime } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  fetchDeploymentsByProjectIdDone,
  fetchDeploymentsByProjectIdError,
  fetchDeploymentsByAppIdDone,
  fetchDeploymentsByAppIdError,
  fetchDeploymentDone,
  fetchDeploymentError,
  addDeploymentDone,
  addDeploymentError,

  // Types
  FETCH_DEPLOYMENTS_BY_PROJECT_ID,
  FETCH_DEPLOYMENTS_BY_APP_ID,
  FETCH_DEPLOYMENT,
  ADD_DEPLOYMENTS,
} from './constants'

export const fetchDeploymentsByProjectId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_PROJECT_ID),
  throttleTime(2000),
  mergeMap(action =>
    api.fetchDeploymentsByProjectId(
      action.payload.projectId,
      fetchDeploymentsByProjectIdDone,
      fetchDeploymentsByProjectIdError,
    )),
)

export const fetchDeploymentsByAppId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_APP_ID),
  mergeMap(action =>
    api.fetchDeploymentsByAppId(
      action.payload.appId,
      fetchDeploymentsByAppIdDone,
      fetchDeploymentsByAppIdError,
    )),
)

export const fetchDeployment = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENT),
  mergeMap(action =>
    api.fetchDeployment(
      action.payload,
      fetchDeploymentDone,
      fetchDeploymentError,
    )),
)

export const addDeployment = action$ => action$.pipe(
  ofType(ADD_DEPLOYMENTS),
  mergeMap(action =>
    api.addDeployment(
      action.payload.appId,
      action.payload.data,
      addDeploymentDone,
      addDeploymentError,
    )),
)

export default combineEpics(
  fetchDeploymentsByProjectId,
  fetchDeploymentsByAppId,
  addDeployment,
  fetchDeployment
)
