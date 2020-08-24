/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { sourceProviders, socialAccounts } from 'app/services/devopness'

import {
  // Actions
  fetchProvidersDone,
  fetchProvidersError,
  fetchProviderByIdDone,
  fetchProviderByIdError,
  deleteProviderByIdDone,
  deleteProviderByIdError,
  fetchProviderLinkDone,
  fetchProviderLinkError,
  addSourceProviderDone,
  addSourceProviderError,

  // Types
  FETCH_PROVIDERS,
  FETCH_PROVIDER_BY_ID,
  DELETE_PROVIDER_BY_ID,
  FETCH_PROVIDERS_LINKS,
  ADD_SOCIAL_PROVIDER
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
    sourceProviders.getSourceProvider(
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

export const fetchProviderLink = action$ => action$.pipe(
  ofType(FETCH_PROVIDERS_LINKS),
  mergeMap(action =>
    socialAccounts.getProviderUrl(
      action.payload,
      fetchProviderLinkDone,
      fetchProviderLinkError,
    )),
)

export const addSourceProvider = action$ => action$.pipe(
  ofType(ADD_SOCIAL_PROVIDER),
  mergeMap(action =>
    sourceProviders.addSourceProvider(
      action.payload.provider,
      action.payload.callback_code,
      addSourceProviderDone,
      addSourceProviderError,
    )),
)

export default combineEpics(
  fetchProviders,
  fetchProviderById,
  deleteProviderById,
  fetchProviderLink,
  addSourceProvider
)
