import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import {
  // Actions
  addSSLDone,
  addSSLError,
  deleteSSLDone,
  deleteSSLError,

  // Types
  ADD_SSL,
  DELETE_SSL,
} from './constants'
import { CreateActionProps } from 'src/helpers/redux'
import { ssl } from 'src/services/devopness'

export const addSSL = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(ADD_SSL),
    mergeMap<CreateActionProps, any>((action) => {
      if (
        action.payload.params.applicationId &&
        action.payload.params.sslCertificateCreate
      ) {
        return ssl.addSSL(
          action.payload.params.applicationId,
          action.payload.params.sslCertificateCreate,
          addSSLDone,
          addSSLError
        )
      }
    })
  )

export const deleteSSL = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(DELETE_SSL),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.sslCertificateId) {
        return ssl.deleteSSL(
          action.payload.params.sslCertificateId,
          deleteSSLDone,
          deleteSSLError
        )
      }
    })
  )

export default combineEpics(addSSL, deleteSSL)
