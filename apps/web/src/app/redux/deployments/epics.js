/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { tap, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  fetchDeploymentsByProjectIdDone,
  fetchDeploymentsByProjectIdError,
  fetchDeploymentsByAppIdDone,
  fetchDeploymentsByAppIdError,
  addDeploymentDone,
  addDeploymentError,
  fetchBranchesDone,
  fetchBranchesError,

  // Types
  FETCH_DEPLOYMENTS_BY_PROJECT_ID,
  FETCH_DEPLOYMENTS_BY_APP_ID,
  ADD_DEPLOYMENTS,
  FETCH_BRANCHES,
} from './constants'

export const fetchDeploymentsByProjectId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_PROJECT_ID),
  tap(console.log),
  mergeMap(action =>
    api.fetchDeploymentsByProjectId(
      action.payload.projectId,
      fetchDeploymentsByProjectIdDone,
      fetchDeploymentsByProjectIdError,
    )),
)

export const fetchDeploymentsByAppId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_APP_ID),
  tap(console.log),
  mergeMap(action =>
    api.fetchDeploymentsByAppId(
      action.payload.AppId,
      fetchDeploymentsByAppIdDone,
      fetchDeploymentsByAppIdError,
    )),
)

export const addDeployment = action$ => action$.pipe(
  ofType(ADD_DEPLOYMENTS),
  tap(console.log),
  mergeMap(action =>
    api.addDeployment(
      action.payload.projectId,
      action.payload.data,
      addDeploymentDone,
      addDeploymentError,
    )),
)
export const fetchBranches = action$ => action$.pipe(
  ofType(FETCH_BRANCHES),
  tap(console.log),
  mergeMap(action =>
    api.getRepositoryDetails(
      action.payload.provider,
      action.payload.repository,
      fetchBranchesDone,
      fetchBranchesError,
    )),
)

export default combineEpics(
  fetchDeploymentsByProjectId,
  addDeployment,
  fetchBranches,
)
