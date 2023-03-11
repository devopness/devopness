/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { sourceProviders, socialAccounts } from '../../services/devopness'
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
  FETCH_SOURCE_PROVIDERS,
  FETCH_SOURCE_PROVIDER_BY_ID,
  DELETE_SOURCE_PROVIDER_BY_ID,
  FETCH_SOURCE_PROVIDERS_LINKS,
  ADD_SOCIAL_SOURCE_PROVIDER,
} from './constants'
import { ActionProps } from './reducer'

export const fetchProviders = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(FETCH_SOURCE_PROVIDERS),
    mergeMap<ActionProps, any>(() =>
      sourceProviders.listSourceProviders(
        fetchProvidersDone,
        fetchProvidersError
      )
    )
  )

export const fetchProviderById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_SOURCE_PROVIDER_BY_ID),
    mergeMap<ActionProps, any>((action) =>
      sourceProviders.getSourceProvider(
        action.payload.sourceProviderId,
        fetchProviderByIdDone,
        fetchProviderByIdError
      )
    )
  )

export const deleteProviderById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(DELETE_SOURCE_PROVIDER_BY_ID),
    mergeMap<ActionProps, any>((action) =>
      sourceProviders.deleteProviderById(
        action.payload.sourceProviderId,
        deleteProviderByIdDone,
        deleteProviderByIdError
      )
    )
  )

export const fetchProviderLink = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_SOURCE_PROVIDERS_LINKS),
    mergeMap<ActionProps, any>((action) =>
      socialAccounts.getProviderUrl(
        action.payload.socialAccountProviderName,
        fetchProviderLinkDone,
        fetchProviderLinkError
      )
    )
  )

export const addSourceProvider = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(ADD_SOCIAL_SOURCE_PROVIDER),
    mergeMap<ActionProps, any>((action) =>
      sourceProviders.addSourceProvider(
        action.payload.provider,
        action.payload.callback_code,
        addSourceProviderDone,
        addSourceProviderError
      )
    )
  )

export default combineEpics(
  fetchProviders,
  fetchProviderById,
  deleteProviderById,
  fetchProviderLink,
  addSourceProvider
)
