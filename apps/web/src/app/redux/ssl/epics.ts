import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { ActionProps } from './reducer'
import { Actions } from './constants'

import { ssl } from '../../../services/devopness'

import {
  // Actions
  addSSLDone,
  addSSLError,

  // Types
  ADD_SSL,
} from './constants'

export const addSSL = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_SSL),
  mergeMap<ActionProps, any>(action => ssl.addSSL(
    action.payload?.applicationId,
    action.payload?.sslCertificateCreate,
    addSSLDone,
    addSSLError,
  )),
)

export default combineEpics(
  addSSL
)
