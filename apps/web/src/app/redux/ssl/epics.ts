import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { ActionProps } from './reducer'
import { Actions } from './constants'

import { ssl } from '../../../services/devopness'

import {
  // Actions
  addSSLDone,
  addSSLError,
  deleteSSLDone,
  deleteSSLError,

  // Types
  ADD_SSL,
  DELETE_SSL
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

export const deleteSSL = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(DELETE_SSL),
  mergeMap<ActionProps, any>(action =>
    ssl.deleteSSL(
      action.payload.sslCertificateId,
      () => deleteSSLDone(action.payload),
      deleteSSLError,
    )),
)

export default combineEpics(
  addSSL,
  deleteSSL
)
