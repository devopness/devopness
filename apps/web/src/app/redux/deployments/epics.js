/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { map, mergeMap, throttleTime } from 'rxjs/operators'

import { deployments } from '../../../services/devopness'

import {
  // Actions
  fetchDeploymentsByProjectIdDone,
  fetchDeploymentsByProjectIdError,
  fetchDeploymentsByApplicationIdDone,
  fetchDeploymentsByApplicationIdError,
  fetchDeploymentDone,
  fetchDeploymentError,
  addApplicationDeploymentDone,
  addApplicationDeploymentError,
  fetchDeploymentStepLogDone,
  fetchDeploymentStepLogError,

  // Types
  FETCH_DEPLOYMENTS_BY_PROJECT_ID,
  FETCH_DEPLOYMENTS_BY_APP_ID,
  FETCH_DEPLOYMENT,
  ADD_DEPLOYMENTS,
  FETCH_DEPLOYMENT_STEP_LOG,
} from './constants'

export const fetchDeploymentsByProjectId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_PROJECT_ID),
  throttleTime(2000),
  mergeMap(action =>
    deployments.fetchDeploymentsByProjectId(
      action.payload.projectId,
      fetchDeploymentsByProjectIdDone,
      fetchDeploymentsByProjectIdError,
    )),
)

export const fetchDeploymentsByApplicationId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_APP_ID),
  mergeMap(action =>
    deployments.fetchDeploymentsByApplicationId(
      action.payload.applicationId,
      fetchDeploymentsByApplicationIdDone,
      fetchDeploymentsByApplicationIdError,
    )),
)

export const fetchDeployment = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENT),
  mergeMap(action =>
    deployments.fetchDeployment(
      action.payload.deployId,
      fetchDeploymentDone,
      fetchDeploymentError,
    )),
)

export const addApplicationDeployment = action$ => action$.pipe(
  ofType(ADD_DEPLOYMENTS),
  mergeMap(action =>
    deployments.addApplicationDeployment(
      action.payload.applicationId,
      action.payload.data,
      addApplicationDeploymentDone,
      addApplicationDeploymentError,
    )),
)

export const fetchDeploymentStepLog = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENT_STEP_LOG),
  map(action => action.payload),
  mergeMap(({ deploymentId, deploymentStepOrder }) =>
    deployments.fetchDeploymentStepLog(
      deploymentId,
      deploymentStepOrder,
      (data) => fetchDeploymentStepLogDone({ deploymentId, deploymentStepOrder, ...data }),
      fetchDeploymentStepLogError
    ),
  )
)

export default combineEpics(
  fetchDeploymentsByProjectId,
  fetchDeploymentsByApplicationId,
  addApplicationDeployment,
  fetchDeployment,
  fetchDeploymentStepLog
)
