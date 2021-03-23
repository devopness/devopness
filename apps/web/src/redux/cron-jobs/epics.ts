import {
  ADD_CRON_JOBS,
  Actions,
  DELETE_CRON_JOBS,
  FETCH_CRON_JOBS_BY_ID,
  FETCH_CRON_JOBS_BY_PROJECT_ID,
  FETCH_LIST_ENVIRONMENT_CRON_JOBS,
  UPDATE_CRON_JOB,
  addCronJobsDone,
  addCronJobsError,
  deleteCronJobsDone,
  deleteCronJobsError,
  fetchCronJobsByIdDone,
  fetchCronJobsByIdError,
  fetchCronJobsByProjectIdDone,
  fetchCronJobsByProjectIdError,
  fetchListEnvironmentCronJobsDone,
  fetchListEnvironmentCronJobsError,
  updateCronJobDone,
  updateCronJobError,
} from './constants'
import { ActionsObservable, combineEpics, ofType } from 'redux-observable'

import { CreateActionProps } from '../../helpers/redux'
import { cronJobs } from '../../services/devopness'
import { mergeMap } from 'rxjs/operators'

export const fetchCronJobsByProjectId = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_CRON_JOBS_BY_PROJECT_ID),
  mergeMap<CreateActionProps, any>(action =>
    cronJobs.fetchCronJobsByProjectId(
      action.payload.params.projectId,
      fetchCronJobsByProjectIdDone,
      fetchCronJobsByProjectIdError,
    )),
)

export const fetchListEnvironmentCronJobs = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_LIST_ENVIRONMENT_CRON_JOBS),
  mergeMap<CreateActionProps, any>(action =>
    cronJobs.fetchListEnvironmentCronJobs(
      action.payload.params.environmentId,
      fetchListEnvironmentCronJobsDone,
      fetchListEnvironmentCronJobsError,
    )),
)

export const fetchCronJobsById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_CRON_JOBS_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    cronJobs.fetchCronJobsById(
      action.payload.params.cronJobId,
      fetchCronJobsByIdDone,
      fetchCronJobsByIdError,
    )),
)

export const addCronJobs = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_CRON_JOBS),
  mergeMap<CreateActionProps, any>(action =>
    cronJobs.addCronJobs(
      action.payload.params.projectId,
      action.payload.params.data,
      addCronJobsDone,
      addCronJobsError,
    )),
)

export const updateCronJob = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(UPDATE_CRON_JOB),
  mergeMap<CreateActionProps, any>(action =>
    cronJobs.updateCronJob(
      action.payload.params.data.id,
      action.payload.params.data,
      updateCronJobDone,
      updateCronJobError,
    )),
)

export const deleteCronJobs = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(DELETE_CRON_JOBS),
  mergeMap<CreateActionProps, any>(action =>
    cronJobs.deleteCronJobs(
      action.payload.params.keyId,
      deleteCronJobsDone,
      deleteCronJobsError,
    )),
)

export default combineEpics(
  fetchCronJobsByProjectId,
  fetchListEnvironmentCronJobs,
  fetchCronJobsById,
  addCronJobs,
  updateCronJob,
  deleteCronJobs,
)
