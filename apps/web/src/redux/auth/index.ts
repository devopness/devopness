import { useSelector, useDispatch } from 'react-redux'

import { SdkModels } from '@devopness/sdk-js'

import { stopPolling } from '../../app/redux/actions/constants'
import { useProfile } from '../../app/redux/profile'
import { resetState } from '../constants'
import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
// Make easy to import all important ducks information
import epics, { LogoutHandlerProps } from './epics'
import reducer, { initialState, InitialStateAuth } from './reducer'
import { Analytics } from 'src/helpers/Analytics'

export { epics, reducer, initialState }

// Setup redux hook
export const useAuth = () => {
  // select duck from store
  const state = useSelector<InitialStateRoot, InitialStateAuth>(
    (state) => state.auth
  )
  const dispatch = useDispatch()

  // set actions with dispatch
  const actions = {
    login: (data: SdkModels.UserLogin) => {
      dispatch(actionCreators.login(data))
    },
    logout: (data?: LogoutHandlerProps) => {
      dispatch(stopPolling())
      dispatch(actionCreators.logout(data))
      Analytics.resetUserIdentity()
      // reset initial state
      dispatch(resetState())
    },
    signUp: (data: SdkModels.UserCreate) => {
      return dispatch(actionCreators.signUp(data))
    },
    setRequestErrors: (data: any) => {
      return dispatch(actionCreators.setRequestErrors(data))
    },
    resetErrors: () => dispatch(actionCreators.resetErrors()),
    setSignupDone: (signupDone: boolean) => {
      return dispatch(actionCreators.setSignupDone(signupDone))
    },
    sendPasswordResetLink: (email: string) => {
      return dispatch(
        actionCreators.sendPasswordResetLink({
          userPasswordSendResetLink: { email },
        })
      )
    },
    requireUserPayment: (data: { isPaymentRequired: boolean }) => {
      return dispatch(actionCreators.requireUserPayment(data))
    },
    activateUserAccount: (data: {
      userVerify: SdkModels.UserVerify
      isLogged: boolean
      callbackSuccess?: () => any
    }) => {
      return dispatch(actionCreators.activateUserAccount(data))
    },
    resetPasswordResetLinkError: () => {
      return dispatch(actionCreators.resetPasswordResetLinkError())
    },
    resetPasswordResetLinkSuccess: () => {
      return dispatch(actionCreators.resetPasswordResetLinkSuccess())
    },
    resetUserPassword: (userPasswordReset: SdkModels.PasswordUserReset) => {
      return dispatch(actionCreators.resetUserPassword({ userPasswordReset }))
    },
    resetActivateUserAccountData: () => {
      return dispatch(actionCreators.resetActivateUserAccountData())
    },
    setIsLogged: (isLogged: boolean) => {
      return dispatch(actionCreators.setIsLogged({ isLogged }))
    },
  }

  return {
    ...state,
    ...actions,
  }
}
