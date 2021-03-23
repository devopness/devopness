/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap, throttleTime } from 'rxjs/operators'

import { deployments, logs } from 'src/services/devopness'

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
  mergeMap(action => {
    if (action.payload.params.projectId) {
      return deployments.fetchDeploymentsByProjectId(
        action.payload.params.projectId,
        fetchDeploymentsByProjectIdDone,
        fetchDeploymentsByProjectIdError,
      )
    }
  })
)

export const fetchDeploymentsByApplicationId = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENTS_BY_APP_ID),
  mergeMap(action => {
    if (action.payload.params.applicationId) {
      return deployments.fetchDeploymentsByApplicationId(
        action.payload.params.applicationId,
        fetchDeploymentsByApplicationIdDone,
        fetchDeploymentsByApplicationIdError,
      )
    }
  })
)

export const fetchDeployment = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENT),
  mergeMap(action => {
    if (action.payload.params.deployId) {
      return deployments.fetchDeployment(
        action.payload.params.deployId,
        fetchDeploymentDone,
        fetchDeploymentError,
      )
    }
  })
)

export const addApplicationDeployment = action$ => action$.pipe(
  ofType(ADD_DEPLOYMENTS),
  mergeMap(action => {
    if (action.payload.params.applicationId && action.payload.params.data) {
      return deployments.addApplicationDeployment(
        action.payload.params.applicationId,
        action.payload.params.data,
        addApplicationDeploymentDone,
        addApplicationDeploymentError,
      )
    }
  })
)

export const fetchDeploymentStepLog = action$ => action$.pipe(
  ofType(FETCH_DEPLOYMENT_STEP_LOG),
  mergeMap((action) => {
    if (action.payload.params.deploymentId && action.payload.params.deploymentStepOrder) {
      return logs.getDeploymentStepLog(
        action.payload.params.deploymentId,
        action.payload.params.deploymentStepOrder,
        fetchDeploymentStepLogDone,
        fetchDeploymentStepLogError
      )
    }
  })
)

export default combineEpics(
  fetchDeploymentsByProjectId,
  fetchDeploymentsByApplicationId,
  addApplicationDeployment,
  fetchDeployment,
  fetchDeploymentStepLog,
)
