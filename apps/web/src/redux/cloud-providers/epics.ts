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
  // actionCreators
  addCredentialDone,
  addCredentialError,
  fetchCredentialsDone,
  fetchCredentialsError,
} from './constants'

export const addCredential = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(ADD_CREDENTIAL),
    mergeMap<CreateActionProps, any>((action) =>
      cloudProviders.addCredential(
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

export default combineEpics(addCredential, fetchCredentials)
