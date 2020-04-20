import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  login,
  logout,
  signUp,
  setRequestErrors,
  resetErrors,
  setSignupDone,
  validateAuthKey
} from './constants'
// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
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
  const state = useSelector(state => state.auth) // select duck from store
  const dispatch = useDispatch()
  const { errorResponse } = state

  const actions = { // set actions with dispatch
    login: data => dispatch(login(data)),
    logout: data => {
      dispatch(stopPolling())
      dispatch(logout(data))
      dispatch(resetState()) // reset initial state
    },
    signUp: data => dispatch(signUp(data)),
    setRequestErrors: data => dispatch(setRequestErrors(data)),
    resetErrors: data => dispatch(resetErrors(data)),
    setSignupDone: data => dispatch(setSignupDone(data)),
    validateAuthKey: data => dispatch(validateAuthKey(data)),
  }

  useNotificationWithEffect(() => actions.setRequestErrors(null), errorResponse)

  return {
    ...state,
    ...actions,
  }
}
