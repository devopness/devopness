/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { users } from '../../../services/devopness'

import {
  // Actions
  fetchProfileDone,
  fetchProfileError,

  // Types
  FETCH_PROFILE,
} from './constants'

export const fetchProfile = action$ => action$.pipe(
  ofType(FETCH_PROFILE),
  mergeMap(action =>
    users.getMyProfile(
      fetchProfileDone,
      fetchProfileError,
    )),
)

export default combineEpics(
  fetchProfile,
)
