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
  const { ssl } = state

  const dispatch = useDispatch()
  const actions = {
    addSSL: (applicationId: number, sslCertificateCreate: SdkModels.SslCertificateCreate) => dispatch(actionCreators.addSSL({ applicationId, sslCertificateCreate })),
    deleteSSL: (sslCertificateId: number) => dispatch(actionCreators.deleteSSL({ sslCertificateId })),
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

  useNotificationWithEffect(() => actions.resetSSLDone(), ssl.error, getTypeError(ssl.error))
  useNotificationWithEffect(() => actions.resetSSLError(), ssl.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
