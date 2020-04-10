/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  fetchApplicationsDone,
  fetchApplicationsError,
  fetchApplicationDone,
  fetchApplicationError,
  fetchApplicationFrameworksDone,
  fetchApplicationFrameworksError,
  upsertApplicationDone,
  upsertApplicationError,
  deleteApplicationDone,
  deleteApplicationError,

  // Types
  FETCH_APPLICATION,
  FETCH_APPLICATIONS,
  FETCH_APPLICATION_FRAMEWORKS,
  UPSERT_APPLICATION,
  DELETE_APPLICATION,
} from './constants'

export const fetchApplications = action$ => action$.pipe(
  ofType(FETCH_APPLICATIONS),
  mergeMap(action =>
    api.fetchApplications(
      action.payload.projectId,
      fetchApplicationsDone,
      fetchApplicationsError,
    )),
)

export const fetchApplication = action$ => action$.pipe(
  ofType(FETCH_APPLICATION),
  mergeMap(action =>
    api.fetchApplication(
      action.payload,
      fetchApplicationDone,
      fetchApplicationError,
    )),
)

export const fetchApplicationFrameworks = action$ => action$.pipe(
  ofType(FETCH_APPLICATION_FRAMEWORKS),
  mergeMap(action =>
    api.fetchStaticFrameworks(
      fetchApplicationFrameworksDone,
      fetchApplicationFrameworksError,
    )),
)

export const upsertApplication = action$ => action$.pipe(
  ofType(UPSERT_APPLICATION),
  mergeMap(action =>
    api.upsertApplication(
      action.payload.projectId,
      action.payload.data,
      upsertApplicationDone,
      upsertApplicationError,
    )),
)

export const deleteApplication = action$ => action$.pipe(
  ofType(DELETE_APPLICATION),
  mergeMap(action =>
    api.deleteApplication(
      action.payload,
      () => deleteApplicationDone(action.payload.appId),
      deleteApplicationError,
    )),
)

export default combineEpics(
  fetchApplications,
  fetchApplication,
  fetchApplicationFrameworks,
  upsertApplication,
  deleteApplication,
)
