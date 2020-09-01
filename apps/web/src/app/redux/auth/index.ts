import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import { useNotificationWithEffect } from '../../hooks/notification'

import {
  login,
  logout,
  signUp,
  setRequestErrors,
  resetErrors,
  setSignupDone,
  validateAuthKey,
  sendPasswordResetLink,
  resetPasswordResetLinkError,
  resetPasswordResetLinkSuccess,
  resetUserPassword,
} from './constants'
// Make easy to import all important ducks information
import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'

import { resetState } from '../constants'
import { stopPolling } from '../actions/constants'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useAuth = () => {
  // select duck from store
  const state = useSelector<any, InitialState>(state => state.auth)
  const dispatch = useDispatch()

  const { errorResponse } = state

  // set actions with dispatch
  const actions = {
    login: (data: SdkModels.LoginCredentials) => dispatch(login(data)),
    logout: () => {
      dispatch(stopPolling())
      dispatch(logout())
      // reset initial state
      dispatch(resetState())
    },
    signUp: (data: SdkModels.UserCreate) => dispatch(signUp(data)),
    setRequestErrors: (data: any) => dispatch(setRequestErrors(data)),
    resetErrors: (data: any) => dispatch(resetErrors(data)),
    setSignupDone: (data: any) => dispatch(setSignupDone(data)),
    validateAuthKey: (data: any) => dispatch(validateAuthKey(data)),
    sendPasswordResetLink: (email: string) => dispatch(
      sendPasswordResetLink({ userPasswordSendResetLink: { email }})
    ),
    resetPasswordResetLinkError: () => dispatch(resetPasswordResetLinkError()),
    resetPasswordResetLinkSuccess: () => dispatch(resetPasswordResetLinkSuccess()),
    resetUserPassword: (userPasswordReset: SdkModels.UserPasswordReset) => dispatch(resetUserPassword({ userPasswordReset }))
  }

  useNotificationWithEffect(() => actions.setRequestErrors(null), errorResponse)

  return {
    ...state,
    ...actions,
  }
}
