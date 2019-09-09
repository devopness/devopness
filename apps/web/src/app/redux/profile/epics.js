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
  fetchProfileDone,
  fetchProfileError,

  // Types
  FETCH_PROFILE,
} from './constants'

export const fetchProjectsList = action$ => action$.pipe(
  ofType(FETCH_PROFILE),
  tap(console.log),
  mergeMap(action =>
    api.getMyProfile(
      fetchProfileDone,
      fetchProfileError,
    )),
)

export default combineEpics(
  fetchProjectsList,
)
