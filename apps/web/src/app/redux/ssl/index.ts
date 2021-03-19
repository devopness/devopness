import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
import { useNotificationWithEffect } from '../../../hooks/notification'

import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const useSSL = () => {
  const state = useSelector<any, InitialState>(state => state.ssl)
  const dispatch = useDispatch()

  const actions = {
    addSSL: (applicationId: number, sslCertificateCreate: SdkModels.SslCertificateCreate) => {
      return dispatch(actionCreators.addSSL({
        params: { applicationId, sslCertificateCreate }
      }))
    },
    deleteSSL: (sslCertificateId: number) => dispatch(actionCreators.deleteSSL({
      params: { sslCertificateId }
    })),
    resetSSLDone: () => dispatch(actionCreators.resetSSLDone()),
    resetSSLError: () => dispatch(actionCreators.resetSSLError()),
    resetSSLData: () => dispatch(actionCreators.resetSSLData())
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(actions.resetSSLDone, state.ssl.error, getTypeError(state.ssl.error))

  return {
    ...state,
    ...actions,
  }
}
