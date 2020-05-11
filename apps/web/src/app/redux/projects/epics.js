/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import pickBy from 'lodash/pickBy'
import { ofType, combineEpics } from 'redux-observable'
import { map, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  upsertProjectDone,
  fetchProjectsListDone,
  fetchProjectsListError,
  fetchProjectDone,
  fetchProjectError,
  upsertProjectError,
  // Types
  UPSERT_PROJECT,
  FETCH_PROJECTS_LIST,
  FETCH_PROJECT
} from './constants'

export const fetchProjectsList = action$ => action$.pipe(
  ofType(FETCH_PROJECTS_LIST),
  mergeMap(action =>
    api.getProjects(
      fetchProjectsListDone,
      fetchProjectsListError,
    )),
)

export const upsertProject = action$ => action$.pipe(
  ofType(UPSERT_PROJECT),
  map(action => pickBy(action.payload, value => Boolean(value))),
  mergeMap(body =>
    api.upsertProject(
      body,
      upsertProjectDone,
      upsertProjectError,
    ))
)

export const fetchProject = action$ => action$.pipe(
  ofType(FETCH_PROJECT),
  mergeMap(action =>
    api.fetchProjectById(
      action.payload,
      [
        fetchProjectDone,
        fetchProjectError,
      ]
    )),
)

export default combineEpics(
  fetchProjectsList,
  upsertProject,
  fetchProject,
)
