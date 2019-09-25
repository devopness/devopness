/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
// import { timer } from 'rxjs'
import { tap, mapTo } from 'rxjs/operators'

// import api from 'app/helpers/api'

import {
  // Constants
  FAKE_DATA,
  // Actions
  fetchDeploymentsDone,
  // fetchDeploymentsError,
  addDeploymentsDone,
  // addDeploymentsError,

  // Types
  FETCH_DEPLOYMENTS,
  ADD_DEPLOYMENTS,
} from './constants'

export const fetchDeployments = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS),
  tap(console.log),
  // timer(1000),
  mapTo(fetchDeploymentsDone(FAKE_DATA)),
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
  mapTo(addDeploymentsDone(FAKE_DATA[0])),
  // mergeMap(action =>
  // api.addDeployments(
  //   action.payload.projectId,
  //   action.payload.data,
  //   addDeploymentsDone,
  //   addDeploymentsError,
  // )),
)

export default combineEpics(
  fetchDeployments,
  addDeployments,
)
