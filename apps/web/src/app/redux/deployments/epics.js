/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { deployments, logs } from 'src/services/devopness'

import {
  // Actions
  fetchDeploymentDone,
  fetchDeploymentError,
  addApplicationDeploymentDone,
  addApplicationDeploymentError,
  fetchDeploymentStepLogDone,
  fetchDeploymentStepLogError,

  // Types
  FETCH_DEPLOYMENT,
  ADD_DEPLOYMENTS,
  FETCH_DEPLOYMENT_STEP_LOG,
} from './constants'

export const fetchDeployment = (action$) =>
  action$.pipe(
    ofType(FETCH_DEPLOYMENT),
    mergeMap((action) => {
      if (action.payload.params.deployId) {
        return deployments.fetchDeployment(
          action.payload.params.deployId,
          fetchDeploymentDone,
          fetchDeploymentError
        )
      }
    })
  )

export const addApplicationDeployment = (action$) =>
  action$.pipe(
    ofType(ADD_DEPLOYMENTS),
    mergeMap((action) => {
      if (action.payload.params.applicationId && action.payload.params.data) {
        return deployments.addApplicationDeployment(
          action.payload.params.applicationId,
          action.payload.params.data,
          addApplicationDeploymentDone,
          addApplicationDeploymentError
        )
      }
    })
  )

export const fetchDeploymentStepLog = (action$) =>
  action$.pipe(
    ofType(FETCH_DEPLOYMENT_STEP_LOG),
    mergeMap((action) => {
      if (
        action.payload.params.deploymentId &&
        action.payload.params.deploymentStepOrder
      ) {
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
  addApplicationDeployment,
  fetchDeployment,
  fetchDeploymentStepLog
)
