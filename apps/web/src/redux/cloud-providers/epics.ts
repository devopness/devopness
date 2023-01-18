/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { cloudProviders } from '../../services/devopness'
import {
  // constants
  ADD_CREDENTIAL,
  FETCH_CREDENTIALS,
  FETCH_CREDENTIAL_BY_ID,
  DELETE_CREDENTIAL_BY_ID,
  // actionCreators
  addCredentialDone,
  addCredentialError,
  fetchCredentialsDone,
  fetchCredentialsError,
  fetchCredentialByIdDone,
  fetchCredentialByIdError,
  deleteCredentialByIdDone,
  deleteCredentialByIdError,
} from './constants'

export const addCredential = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(ADD_CREDENTIAL),
    mergeMap<CreateActionProps, any>((action) =>
      cloudProviders.addCredential(
        action.payload.cloudProviderCode,
        action.payload.credentialCreate,
        addCredentialDone,
        addCredentialError
      )
    )
  )

export const fetchCredentials = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_CREDENTIALS),
    mergeMap<CreateActionProps, any>((action) =>
      cloudProviders.listCredentials(
        action.payload.params.paginator,
        fetchCredentialsDone,
        fetchCredentialsError
      )
    )
  )

export const fetchCredentialById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_CREDENTIAL_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      cloudProviders.fetchCredentialById(
        action.payload.params.credentialId,
        fetchCredentialByIdDone,
        fetchCredentialByIdError
      )
    )
  )

export const deleteCredentialById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(DELETE_CREDENTIAL_BY_ID),
    mergeMap<CreateActionProps, any>((action) =>
      cloudProviders.deleteCredentialById(
        action.payload.params.credentialId,
        deleteCredentialByIdDone,
        deleteCredentialByIdError
      )
    )
  )

export default combineEpics(
  addCredential,
  fetchCredentials,
  fetchCredentialById,
  deleteCredentialById
)
