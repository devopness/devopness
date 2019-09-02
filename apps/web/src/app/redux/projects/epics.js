/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { tap, mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'

import {
  // Actions
  setProjectsList,
  setRequestErrors,
  // Types
  FETCH_PROJECTS_LIST,
} from './constants'

export const fetchProjectsList = action$ => action$.pipe(
  ofType(FETCH_PROJECTS_LIST),
  tap(console.log),
  mergeMap(action =>
    api.projects(
      setProjectsList,
      setRequestErrors,
    ))
)

export default combineEpics(
  fetchProjectsList,
)
