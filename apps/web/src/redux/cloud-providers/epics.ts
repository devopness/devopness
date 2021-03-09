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
  // actionCreators
  addCredentialDone,
  addCredentialError,
} from './constants'

export const addCredential = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(ADD_CREDENTIAL),
    mergeMap<CreateActionProps, any>(action =>
      cloudProviders.addCredential(
        action.payload.credentialCreate,
        addCredentialDone,
        addCredentialError,
      ),
    ),
  )

export default combineEpics(addCredential)
