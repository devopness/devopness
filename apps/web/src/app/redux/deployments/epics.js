/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { tap, mapTo, map, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // FIXME: remove generator
  generateNewEntry,

  // Actions
  fetchDeploymentsDone,
  // fetchDeploymentsError,
  addDeploymentsDone,
  // addDeploymentsError,
  fetchBranchesDone,
  fetchBranchesError,

  // Types
  FETCH_DEPLOYMENTS,
  ADD_DEPLOYMENTS,
  FETCH_BRANCHES,
} from './constants'

export const fetchDeployments = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS),
  tap(console.log),
  // timer(1000), // TODO: add timer
  mapTo(fetchDeploymentsDone([])),
  // mergeMap(action =>
  // api.fetchDeployments(
  //   action.payload.projectId,
  //   fetchDeploymentsDone,
  //   fetchDeploymentsError,
  // )),
)

export const addDeployments = action$ => action$.pipe(
  ofType(ADD_DEPLOYMENTS),
  tap(console.log),
  // timer(1000),
  map(generateNewEntry),
  map(addDeploymentsDone),
  // mergeMap(action =>
  // api.addDeployments(
  //   action.payload.projectId,
  //   action.payload.data,
  //   addDeploymentsDone,
  //   addDeploymentsError,
  // )),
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
  fetchDeployments,
  addDeployments,
  fetchBranches,
)
