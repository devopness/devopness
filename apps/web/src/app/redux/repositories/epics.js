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
  fetchRepositoriesDone,
  fetchRepositoriesError,

  // Types
  FETCH_REPOSITORIES,
} from './constants'

export const fetchRepositories = action$ => action$.pipe(
  ofType(FETCH_REPOSITORIES),
  tap(console.log),
  mergeMap(action =>
    api.fetchRepositories(
      action.payload,
      fetchRepositoriesDone,
      fetchRepositoriesError,
    )),
)

export default combineEpics(
  fetchRepositories,
)
