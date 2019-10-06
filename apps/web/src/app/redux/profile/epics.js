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
  fetchProvidersDone,
  fetchProvidersError,

  // Types
  FETCH_PROFILE,
  FETCH_PROVIDERS,
} from './constants'

export const fetchProfile = action$ => action$.pipe(
  ofType(FETCH_PROFILE),
  tap(console.log),
  mergeMap(action =>
    api.getMyProfile(
      fetchProfileDone,
      fetchProfileError,
    )),
)

export const fetchProviders = action$ => action$.pipe(
  ofType(FETCH_PROVIDERS),
  tap(console.log),
  mergeMap(action =>
    api.getProviderUrl(
      action.payload,
      fetchProvidersDone,
      fetchProvidersError,
    )),
)

export default combineEpics(
  fetchProfile,
  fetchProviders,
)
