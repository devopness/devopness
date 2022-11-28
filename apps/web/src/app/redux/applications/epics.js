/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { applications, staticData } from '../../../services/devopness'
import {
  // Actions
  fetchApplicationsDone,
  fetchApplicationsError,
  fetchListEnvironmentApplicationsDone,
  fetchListEnvironmentApplicationsError,
  fetchApplicationByIdDone,
  fetchApplicationByIdError,
  fetchApplicationFrameworksDone,
  fetchApplicationFrameworksError,
  addApplicationDone,
  addApplicationError,
  updateApplicationDone,
  updateApplicationError,
  deleteApplicationDone,
  deleteApplicationError,

  // Types
  FETCH_APPLICATION_BY_ID,
  FETCH_LIST_ENVIRONMENT_APPLICATIONS,
  FETCH_APPLICATIONS,
  FETCH_APPLICATION_FRAMEWORKS,
  ADD_APPLICATION,
  UPDATE_APPLICATION,
  DELETE_APPLICATION,
} from './constants'

export const fetchApplications = (action$) =>
  action$.pipe(
    ofType(FETCH_APPLICATIONS),
    mergeMap((action) => {
      if (action.payload.params.projectId) {
        return applications.fetchApplications(
          action.payload.params.projectId,
          fetchApplicationsDone,
          fetchApplicationsError
        )
      }
    })
  )

export const fetchListEnvironmentApplications = (action$) =>
  action$.pipe(
    ofType(FETCH_LIST_ENVIRONMENT_APPLICATIONS),
    mergeMap((action) => {
      if (action.payload.params.environmentId) {
        return applications.fetchListEnvironmentApplications(
          action.payload.params.environmentId,
          fetchListEnvironmentApplicationsDone,
          fetchListEnvironmentApplicationsError
        )
      }
    })
  )

export const fetchApplicationById = (action$) =>
  action$.pipe(
    ofType(FETCH_APPLICATION_BY_ID),
    mergeMap((action) => {
      if (action.payload.params.applicationId) {
        return applications.fetchApplicationById(
          action.payload.params.applicationId,
          fetchApplicationByIdDone,
          fetchApplicationByIdError
        )
      }
    })
  )

export const fetchApplicationFrameworks = (action$) =>
  action$.pipe(
    ofType(FETCH_APPLICATION_FRAMEWORKS),
    mergeMap(() => {
      return staticData.listApplicationOptions(
        fetchApplicationFrameworksDone,
        fetchApplicationFrameworksError
      )
    })
  )

export const addApplication = (action$) =>
  action$.pipe(
    ofType(ADD_APPLICATION),
    mergeMap((action) => {
      if (
        action.payload.params.environmentId &&
        action.payload.params.application
      ) {
        return applications.addApplication(
          action.payload.params.environmentId,
          action.payload.params.application,
          addApplicationDone,
          addApplicationError
        )
      }
    })
  )

export const updateApplication = (action$) =>
  action$.pipe(
    ofType(UPDATE_APPLICATION),
    mergeMap((action) => {
      if (action.payload.params.application) {
        return applications.updateApplication(
          action.payload.params.application,
          updateApplicationDone,
          updateApplicationError
        )
      }
    })
  )

export const deleteApplication = (action$) =>
  action$.pipe(
    ofType(DELETE_APPLICATION),
    mergeMap((action) => {
      if (action.payload.params.applicationId) {
        return applications.deleteApplication(
          action.payload.params.applicationId,
          deleteApplicationDone,
          deleteApplicationError
        )
      }
    })
  )

export default combineEpics(
  fetchApplications,
  fetchListEnvironmentApplications,
  fetchApplicationById,
  fetchApplicationFrameworks,
  addApplication,
  updateApplication,
  deleteApplication
)
