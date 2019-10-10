/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import pickBy from 'lodash/pickBy'
import { ofType, combineEpics } from 'redux-observable'
import { tap, map, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  upsertProjectDone,
  upsertApplicationDone,
  fetchProjectsListDone,
  fetchApplicationsListDone,
  setRequestErrors,
  // Types
  UPSERT_PROJECT,
  FETCH_PROJECTS_LIST,
  UPSERT_APPLICATION,
  FETCH_APPLICATIONS_LIST,
} from './constants'

export const fetchProjectsList = action$ => action$.pipe(
  ofType(FETCH_PROJECTS_LIST),
  tap(console.log),
  mergeMap(action =>
    api.getProjects(
      fetchProjectsListDone,
      setRequestErrors,
    )),
)

export const upsertProject = action$ => action$.pipe(
  ofType(UPSERT_PROJECT),
  map(action => pickBy(action.payload, value => Boolean(value))),
  tap(console.log),
  mergeMap(body =>
    api.upsertProject(
      body,
      upsertProjectDone,
      setRequestErrors,
    ))
)

export const upsertApplication = action$ => action$.pipe(
  ofType(UPSERT_APPLICATION),
  tap(console.log),
  mergeMap(body =>
    api.upsertApplication(
      body.payload,
      upsertApplicationDone,
      setRequestErrors,
    ))
)

export const fetchApplicationsList = action$ => action$.pipe(
  ofType(FETCH_APPLICATIONS_LIST),
  tap(console.log),
  mergeMap(action =>
    api.fetchApplicationsList(
      action.payload,
      fetchApplicationsListDone,
      setRequestErrors,
    ))
)

export default combineEpics(
  fetchProjectsList,
  upsertProject,
  upsertApplication,
  fetchApplicationsList,
)
