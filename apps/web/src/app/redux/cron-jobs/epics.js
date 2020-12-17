/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { cronJobs } from '../../../services/devopness'

import {
  // Actions
  fetchCronJobsByProjectIdDone,
  fetchCronJobsByProjectIdError,
  fetchCronJobsByIdDone,
  fetchCronJobsByIdError,
  addCronJobsDone,
  addCronJobsError,
  updateCronJobDone,
  updateCronJobError,
  deleteCronJobsDone,
  deleteCronJobsError,

  // Types
  FETCH_CRON_JOBS_BY_PROJECT_ID,
  FETCH_CRON_JOBS_BY_ID,
  ADD_CRON_JOBS,
  UPDATE_CRON_JOB,
  DELETE_CRON_JOBS,
} from './constants'

export const fetchCronJobsByProjectId = action$ => action$.pipe(
  ofType(FETCH_CRON_JOBS_BY_PROJECT_ID),
  mergeMap(action =>
    cronJobs.fetchCronJobsByProjectId(
      action.payload.projectId,
      fetchCronJobsByProjectIdDone,
      fetchCronJobsByProjectIdError,
    )),
)

export const fetchCronJobsById = action$ => action$.pipe(
  ofType(FETCH_CRON_JOBS_BY_ID),
  mergeMap(action =>
    cronJobs.fetchCronJobsById(
      action.payload.cronJobId,
      fetchCronJobsByIdDone,
      fetchCronJobsByIdError,
    )),
)

export const addCronJobs = action$ => action$.pipe(
  ofType(ADD_CRON_JOBS),
  mergeMap(action =>
    cronJobs.addCronJobs(
      action.payload.projectId,
      action.payload.data,
      addCronJobsDone,
      addCronJobsError,
    )),
)

export const updateCronJob = (action$) => action$.pipe(
  ofType(UPDATE_CRON_JOB),
  mergeMap(action =>
    cronJobs.updateCronJob(
      action.payload.data.id,
      action.payload.data,
      updateCronJobDone,
      updateCronJobError
    ))
)

export const deleteCronJobs = action$ => action$.pipe(
  ofType(DELETE_CRON_JOBS),
  mergeMap(action =>
    cronJobs.deleteCronJobs(
      action.payload.keyId,
      () => deleteCronJobsDone(action.payload.keyId),
      deleteCronJobsError,
    )),
)

export default combineEpics(
  fetchCronJobsByProjectId,
  addCronJobs,
  updateCronJob,
  deleteCronJobs,
  fetchCronJobsById
)
