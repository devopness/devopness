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
  fetchProviderByIdDone,
  fetchProviderByIdError,
  deleteProviderByIdDone,
  deleteProviderByIdError,

  // Types
  FETCH_PROVIDERS,
  FETCH_PROVIDER_BY_ID,
  DELETE_PROVIDER_BY_ID,
} from './constants'

export const fetchProviders = action$ => action$.pipe(
  ofType(FETCH_PROVIDERS),
  mergeMap(action =>
    sourceProviders.listSourceProviders(
      fetchProvidersDone,
      fetchProvidersError
    )),
)

export const fetchProviderById = action$ => action$.pipe(
  ofType(FETCH_PROVIDER_BY_ID),
  mergeMap(action =>
    sourceProviders.getSourceProviderById(
      action.payload,
      fetchProviderByIdDone,
      fetchProviderByIdError
    )),
)

export const deleteProviderById = action$ => action$.pipe(
  ofType(DELETE_PROVIDER_BY_ID),
  mergeMap(action => sourceProviders.deleteProviderById(
    action.payload,
    deleteProviderByIdDone,
    deleteProviderByIdError,
  ))
)

export default combineEpics(
  fetchProviders,
  fetchProviderById,
  deleteProviderById
)
