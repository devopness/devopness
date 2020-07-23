/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { sourceProviders } from 'app/services/devopness'

import {
  // Actions
  fetchProvidersDone,
  fetchProvidersError,

  // Types
  FETCH_PROVIDERS,
} from './constants'

export const fetchProviders = action$ => action$.pipe(
  ofType(FETCH_PROVIDERS),
  mergeMap(action =>
    sourceProviders.listSourceProviders(
      fetchProvidersDone,
      fetchProvidersError
    )),
)

export default combineEpics(
  fetchProviders,
)
