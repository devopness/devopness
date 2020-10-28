/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap, map } from 'rxjs/operators'

import { applications, staticData } from '../../../services/devopness'

import {
  // Actions
  fetchApplicationsDone,
  fetchApplicationsError,
  fetchApplicationDone,
  fetchApplicationError,
  fetchApplicationFrameworksDone,
  fetchApplicationFrameworksError,
  addApplicationDone,
  addApplicationError,
  updateApplicationDone,
  updateApplicationError,
  deleteApplicationDone,
  deleteApplicationError,

  // Types
  FETCH_APPLICATION,
  FETCH_APPLICATIONS,
  FETCH_APPLICATION_FRAMEWORKS,
  ADD_APPLICATION,
  UPDATE_APPLICATION,
  DELETE_APPLICATION,
} from './constants'

export const fetchApplications = action$ => action$.pipe(
  ofType(FETCH_APPLICATIONS),
  mergeMap(action =>
    applications.fetchApplications(
      action.payload.projectId,
      fetchApplicationsDone,
      fetchApplicationsError,
    )),
)

export const fetchApplication = action$ => action$.pipe(
  ofType(FETCH_APPLICATION),
  mergeMap(action =>
    applications.fetchApplication(
      action.payload,
      fetchApplicationDone,
      fetchApplicationError,
    )),
)

export const fetchApplicationFrameworks = action$ => action$.pipe(
  ofType(FETCH_APPLICATION_FRAMEWORKS),
  mergeMap(action =>
    staticData.listApplicationOptions(
      fetchApplicationFrameworksDone,
      fetchApplicationFrameworksError,
    )),
)

export const addApplication = action$ => action$.pipe(
  ofType(ADD_APPLICATION),
  mergeMap(action =>
    applications.addApplication(
      action.payload.projectId,
      action.payload.application,
      addApplicationDone,
      addApplicationError,
    )),
)

export const updateApplication = action$ => action$.pipe(
  ofType(UPDATE_APPLICATION),
  map(action => action.payload),
  mergeMap(application =>
    applications.updateApplication(
      application,
      updateApplicationDone,
      updateApplicationError,
    )),
)

export const deleteApplication = action$ => action$.pipe(
  ofType(DELETE_APPLICATION),
  mergeMap(action =>
    applications.deleteApplication(
      action.payload,
      () => deleteApplicationDone(action.payload.appId),
      deleteApplicationError,
    )),
)

export default combineEpics(
  fetchApplications,
  fetchApplication,
  fetchApplicationFrameworks,
  addApplication,
  updateApplication,
  deleteApplication,
)
