/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import pickBy from 'lodash/pickBy'
import { ofType, combineEpics } from 'redux-observable'
import { map, mergeMap } from 'rxjs/operators'

import { projects } from '../../../services/devopness'

import {
  // Actions
  addProjectDone,
  fetchProjectsDone,
  fetchProjectsError,
  fetchProjectDone,
  fetchProjectError,
  addProjectError,
  // Types
  ADD_PROJECT,
  FETCH_PROJECTS,
  FETCH_PROJECT,
} from './constants'

export const fetchProjects = (action$) =>
  action$.pipe(
    ofType(FETCH_PROJECTS),
    mergeMap(() => projects.getProjects(fetchProjectsDone, fetchProjectsError))
  )

export const addProject = (action$) =>
  action$.pipe(
    ofType(ADD_PROJECT),
    map((action) => pickBy(action.payload, (value) => Boolean(value))),
    mergeMap((project) =>
      projects.addProject(project, addProjectDone, addProjectError)
    )
  )

export const fetchProject = (action$) =>
  action$.pipe(
    ofType(FETCH_PROJECT),
    mergeMap((action) =>
      projects.fetchProjectById(
        action.payload.projectId,
        fetchProjectDone,
        fetchProjectError
      )
    )
  )

export default combineEpics(
  fetchProjects,
  fetchProject,
  addProject,
)
