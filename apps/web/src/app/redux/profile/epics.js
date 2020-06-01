/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import api from 'app/helpers/api'
import { users } from 'app/services/devopness'

import {
  // Actions
  fetchProfileDone,
  fetchProfileError,
  fetchProvidersDone,
  fetchProvidersError,
  linkSocialProviderDone,
  linkSocialProviderError,

  // Types
  FETCH_PROFILE,
  FETCH_PROVIDERS,
  LINK_SOCIAL_PROVIDER,
} from './constants'

export const fetchProfile = action$ => action$.pipe(
  ofType(FETCH_PROFILE),
  mergeMap(action =>
    users.getMyProfile(
      fetchProfileDone,
      fetchProfileError,
    )),
)

export const fetchProviders = action$ => action$.pipe(
  ofType(FETCH_PROVIDERS),
  mergeMap(action =>
    api.getProviderUrl(
      action.payload,
      fetchProvidersDone,
      fetchProvidersError,
    )),
)

export const linkSocialProvider = action$ => action$.pipe(
  ofType(LINK_SOCIAL_PROVIDER),
  mergeMap(action =>
    api.linkSocialProvider(
      action.payload.provider,
      action.payload.code,
      linkSocialProviderDone,
      linkSocialProviderError,
    )),
)

export default combineEpics(
  fetchProfile,
  fetchProviders,
  linkSocialProvider,
)
