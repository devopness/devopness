import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'
// Make easy to import all important ducks information
import reducer, { initialState, InitialStateAuth } from './reducer'
import epics from './epics'

import { InitialStateRoot } from '../type'
import { resetState } from '../constants'
import { stopPolling } from '../../app/redux/actions/constants'

export { epics, reducer, initialState }

interface ActiveUserAccountData {
  userId: number
  activationHash: string
  expires: number
  signature: string
}

// Setup redux hook
export const useAuth = () => {
  // select duck from store
  const state = useSelector<InitialStateRoot, InitialStateAuth>(
    (state) => state.auth
  )
  const dispatch = useDispatch()

  // set actions with dispatch
  const actions = {
    login: (data: SdkModels.LoginCredentials) =>
      dispatch(actionCreators.login(data)),
    logout: () => {
      dispatch(stopPolling())
      dispatch(actionCreators.logout())
      // reset initial state
      dispatch(resetState())
    },
    signUp: (data: SdkModels.UserCreate) =>
      dispatch(actionCreators.signUp(data)),
    setRequestErrors: (data: any) =>
      dispatch(actionCreators.setRequestErrors(data)),
    resetErrors: () => dispatch(actionCreators.resetErrors()),
    setSignupDone: (data: any) => dispatch(actionCreators.setSignupDone(data)),
    validateAuthKey: (data: any) =>
      dispatch(actionCreators.validateAuthKey(data)),
    sendPasswordResetLink: (email: string) =>
      dispatch(
        actionCreators.sendPasswordResetLink({
          userPasswordSendResetLink: { email },
        })
      ),
    resetPasswordResetLinkError: () =>
      dispatch(actionCreators.resetPasswordResetLinkError()),
    resetPasswordResetLinkSuccess: () =>
      dispatch(actionCreators.resetPasswordResetLinkSuccess()),
    resetUserPassword: (userPasswordReset: SdkModels.UserPasswordReset) =>
      dispatch(actionCreators.resetUserPassword({ userPasswordReset })),
    activeUserAccount: (activeUserAccountData: ActiveUserAccountData) =>
      dispatch(actionCreators.activeUserAccount(activeUserAccountData)),
  }

  return {
    ...state,
    ...actions,
  }
}
